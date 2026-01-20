import { View, Text, TouchableOpacity } from 'react-native';
import React, { useRef, useState, useEffect } from 'react';
import { Camera, useCameraDevice } from 'react-native-vision-camera';
import { useNavigation } from '@react-navigation/native';
import { openAIAPIKey } from '../../utils/exports';

const CameraScreen = () => {
  const navigation = useNavigation();
  const device = useCameraDevice('back');
  const cameraRef = useRef<Camera>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [countdown, setCountdown] = useState(10);
  const [isCameraInitialized, setIsCameraInitialized] = useState(false);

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

  useEffect(() => {
    if (isCameraInitialized) {
      startRecording();
    }
  }, [isCameraInitialized]);

  const startRecording = async () => {
    try {
      if (cameraRef.current) {
        setIsRecording(true);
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
          },
        });
      }
    } catch (error) {
      console.error('Error starting recording:', error);
      setIsRecording(false);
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

  if (device == null) {
    return (
      <View className="flex-1 items-center justify-center bg-gray-900">
        <Text className="text-white text-xl font-bold">📷 No Camera Available</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-black">
      <Camera
        ref={cameraRef}
        className="absolute top-0 left-0 right-0 bottom-0"
        device={device}
        isActive={true}
        video={true}
        onInitialized={() => setIsCameraInitialized(true)}
      />

      {isRecording && (
        <View className="absolute top-24 self-center">
          <View className="bg-gradient-to-br from-red-500 to-red-600 px-10 py-6 rounded-full shadow-2xl border-4 border-white/30">
            <Text className="text-white text-6xl font-black tracking-wider">
              {countdown}s
            </Text>
          </View>
        </View>
      )}

      <View className="absolute bottom-20 left-0 right-0 flex-row justify-center items-center gap-4 px-5">
        {isRecording && (
          <TouchableOpacity
            className="bg-gradient-to-br from-amber-500 to-orange-600 px-8 py-4 rounded-2xl shadow-lg active:scale-95 border-2 border-amber-400/50"
            onPress={stopRecording}
          >
            <Text className="text-white text-lg font-bold tracking-wide">⏹ Stop Early</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          className="bg-gradient-to-br from-gray-700 to-gray-800 px-8 py-4 rounded-2xl shadow-lg active:scale-95 border-2 border-gray-600/50"
          onPress={() => navigation.goBack()}
        >
          <Text className="text-white text-lg font-bold tracking-wide">✕ Close</Text>
        </TouchableOpacity>
      </View>

      {/* Recording indicator */}
      {isRecording && (
        <View className="absolute top-12 left-5 flex-row items-center gap-2 bg-red-500/90 px-4 py-2 rounded-full">
          <View className="w-3 h-3 bg-white rounded-full" />
          <Text className="text-white text-sm font-semibold">RECORDING</Text>
        </View>
      )}
    </View>
  );
};

export default CameraScreen;
