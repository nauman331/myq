import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import React, { useRef, useState, useEffect } from 'react';
import {
  Camera,
  useCameraDevice,
  CameraDevice,
} from 'react-native-vision-camera';
import { useNavigation } from '@react-navigation/native';
import { openAIAPIKey } from '../../utils/exports';

const CameraScreen = () => {
  const navigation = useNavigation();
  const device = useCameraDevice('back');
  const cameraRef = useRef<Camera>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [countdown, setCountdown] = useState(10);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    if (isRecording && countdown > 0) {
      timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
    } else if (isRecording && countdown === 0) {
      stopRecording();
    }
    return () => clearTimeout(timer);
  }, [isRecording, countdown]);

  const startRecording = async () => {
    try {
      if (cameraRef.current) {
        setIsRecording(true);
        setHasStarted(true);
        setCountdown(10);

        await cameraRef.current.startRecording({
          onRecordingFinished: async video => {
            console.log('Video recorded:', video.path);
            await uploadVideoToOpenAI(video.path);
            navigation.goBack();
          },
          onRecordingError: error => {
            console.error('Recording error:', error);
            setIsRecording(false);
            setHasStarted(false);
          },
        });
      }
    } catch (error) {
      console.error('Error starting recording:', error);
      setIsRecording(false);
      setHasStarted(false);
    }
  };

  const stopRecording = async () => {
    try {
      if (cameraRef.current && isRecording) {
        await cameraRef.current.stopRecording();
        setIsRecording(false);
      }
    } catch (error) {
      console.error('Error stopping recording:', error);
    }
  };

  const uploadVideoToOpenAI = async (videoUri: string) => {
    try {
      console.log('Uploading video to OpenAI:', videoUri);

      // Create FormData to upload video
      const formData = new FormData();
      formData.append('file', {
        uri: videoUri,
        type: 'video/mp4',
        name: 'golf_swing.mp4',
      } as any);

      const response = await fetch('https://api.openai.com/v1/files', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${openAIAPIKey}`,
        },
        body: formData,
      });

      const data = await response.json();
      console.log('Video uploaded to OpenAI:', data);

      // You can now use the file ID to analyze the video
      // Example: Send to GPT-4 Vision or other OpenAI endpoints
    } catch (error) {
      console.error('Error uploading video to OpenAI:', error);
    }
  };

  if (device == null) return <Text>No Camera Available</Text>;

  return (
    <View style={styles.container}>
      <Camera
        ref={cameraRef}
        style={StyleSheet.absoluteFill}
        device={device}
        isActive={true}
        video={true}
      />

      {isRecording && (
        <View style={styles.timerContainer}>
          <Text style={styles.timerText}>{countdown}s</Text>
        </View>
      )}

      <View style={styles.controls}>
        {!hasStarted && (
          <TouchableOpacity
            style={[styles.button, styles.recordButton]}
            onPress={startRecording}
          >
            <Text style={styles.buttonText}>Start Recording</Text>
          </TouchableOpacity>
        )}

        {isRecording && (
          <TouchableOpacity
            style={[styles.button, styles.stopButton]}
            onPress={stopRecording}
          >
            <Text style={styles.buttonText}>Stop Early</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={[styles.button, styles.closeButton]}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.buttonText}>Close</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  timerContainer: {
    position: 'absolute',
    top: 100,
    alignSelf: 'center',
    backgroundColor: 'rgba(239, 68, 68, 0.9)',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 50,
  },
  timerText: {
    color: '#fff',
    fontSize: 48,
    fontWeight: 'bold',
  },
  controls: {
    position: 'absolute',
    bottom: 80,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
    paddingHorizontal: 20,
  },
  button: {
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 10,
    minWidth: 120,
    alignItems: 'center',
  },
  recordButton: {
    backgroundColor: '#ef4444',
  },
  stopButton: {
    backgroundColor: '#f59e0b',
  },
  closeButton: {
    backgroundColor: '#6b7280',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default CameraScreen;
