import { View, Text, TouchableOpacity } from 'react-native';
import React, { useRef, useState, useEffect } from 'react';
import {
  Camera,
  useCameraDevice,
  useCameraPermission,
} from 'react-native-vision-camera';
import { useNavigation } from '@react-navigation/native';
import { openAIAPIKey } from '../../utils/exports';

const CameraScreen = () => {
  const navigation = useNavigation();
  const device = useCameraDevice('back');
  const cameraRef = useRef<Camera>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [countdown, setCountdown] = useState(10);
  const [isCameraInitialized, setIsCameraInitialized] = useState(false);
  const { hasPermission, requestPermission } = useCameraPermission();
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [isCheckingPermission, setIsCheckingPermission] = useState(true);

  useEffect(() => {
    checkCameraPermission();
  }, []);

  const checkCameraPermission = async () => {
    try {
      setIsCheckingPermission(true);
      if (hasPermission === false) {
        const permission = await requestPermission();
        if (!permission) {
          setCameraError('Camera permission denied');
        }
      }
    } catch (error: any) {
      if (error?.message?.includes('restricted')) {
        setCameraError('Camera is restricted by device policy');
      } else {
        setCameraError('Unable to access camera');
      }
    } finally {
      setIsCheckingPermission(false);
    }
  };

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
            if (error?.message?.includes('restricted')) {
              setCameraError('Camera is restricted by device policy');
            }
            setIsRecording(false);
          },
        });
      }
    } catch (error: any) {
      console.error('Error starting recording:', error);
      if (error?.message?.includes('restricted')) {
        setCameraError('Camera is restricted by device policy');
      }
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

  if (isCheckingPermission) {
    return (
      <View className="flex-1 items-center justify-center bg-gray-900">
        <Text className="text-white text-xl font-bold">Loading camera...</Text>
      </View>
    );
  }

  if (device == null || hasPermission === false || cameraError) {
    return (
      <View className="flex-1 items-center justify-center bg-gray-900 px-8">
        <Text className="text-white text-6xl mb-6">📷</Text>
        <Text className="text-white text-xl font-bold text-center mb-4">
          {cameraError || 'Camera Not Available'}
        </Text>
        <Text className="text-gray-400 text-base text-center mb-8">
          {cameraError?.includes('restricted')
            ? 'Your device administrator has restricted camera access. Please contact your IT department for assistance.'
            : 'Please check your device settings and ensure camera permissions are enabled.'}
        </Text>
        <TouchableOpacity
          className="bg-blue-500 px-8 py-4 rounded-2xl shadow-lg active:scale-95"
          onPress={() => navigation.goBack()}
          activeOpacity={0.8}
        >
          <Text className="text-white text-lg font-bold">Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-black">
      <Camera
        ref={cameraRef}
        style={{ flex: 1 }}
        device={device}
        isActive={true}
        video={true}
        onInitialized={() => setIsCameraInitialized(true)}
        onError={error => {
          console.error('Camera error:', error);
          if (error?.message?.includes('restricted')) {
            setCameraError('Camera is restricted by device policy');
          }
        }}
      />

      {isRecording && (
        <View className="absolute top-24 self-center">
          <View className="bg-red-500 px-12 py-8 rounded-3xl shadow-2xl border-4 border-white/40">
            <Text className="text-white text-7xl font-black tracking-wider text-center">
              {countdown}
            </Text>
            <Text className="text-white text-sm font-semibold text-center mt-1">
              seconds
            </Text>
          </View>
        </View>
      )}

      <View className="absolute bottom-20 left-0 right-0 flex-row justify-center items-center gap-4 px-5">
        {isRecording && (
          <TouchableOpacity
            className="bg-amber-500 px-8 py-4 rounded-2xl shadow-lg active:scale-95 border-2 border-amber-400"
            onPress={stopRecording}
            activeOpacity={0.8}
          >
            <Text className="text-white text-lg font-bold tracking-wide">
              ⏹ Stop Early
            </Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          className="bg-gray-700 px-8 py-4 rounded-2xl shadow-lg active:scale-95 border-2 border-gray-600"
          onPress={() => navigation.goBack()}
          activeOpacity={0.8}
        >
          <Text className="text-white text-lg font-bold tracking-wide">
            ✕ Close
          </Text>
        </TouchableOpacity>
      </View>

      {isRecording && (
        <View className="absolute top-12 left-5 flex-row items-center gap-2 bg-red-500 px-5 py-3 rounded-2xl shadow-lg border-2 border-white/30">
          <View className="w-3 h-3 bg-white rounded-full animate-pulse" />
          <Text className="text-white text-sm font-bold tracking-wide">
            RECORDING
          </Text>
        </View>
      )}
    </View>
  );
};

export default CameraScreen;
