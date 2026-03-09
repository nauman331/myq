import { View, Text, TouchableOpacity, AppState } from 'react-native';
import React, { useRef, useState, useEffect, useCallback } from 'react';
import {
  Camera,
  useCameraDevice,
  useCameraPermission,
} from 'react-native-vision-camera';
import {
  useNavigation,
  useIsFocused,
  useFocusEffect,
} from '@react-navigation/native';
import RNFS from 'react-native-fs';
import { apiURL } from '../../utils/exports';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store/store';
import { ALERT_TYPE, Toast } from 'react-native-alert-notification';
import ImageResizer from '@bam.tech/react-native-image-resizer';
import { golfCoachPrompt } from '../../utils/prompts';

// Helper to check if ImageResizer is available
const isImageResizerAvailable =
  ImageResizer && typeof ImageResizer.createResizedImage === 'function';

const CameraScreen = () => {
  const navigation = useNavigation();
  const isFocused = useIsFocused();
  const appState = useRef(AppState.currentState);
  const [isAppActive, setIsAppActive] = useState(appState.current === 'active');
  const token = useSelector((state: RootState) => state.auth.token);

  const device = useCameraDevice('back');
  const cameraRef = useRef<Camera>(null);
  const capturedPhotosRef = useRef<string[]>([]);

  const [isRecording, setIsRecording] = useState(false);
  const [countdown, setCountdown] = useState(5);
  const [isCameraInitialized, setIsCameraInitialized] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const { hasPermission, requestPermission } = useCameraPermission();

  useFocusEffect(
    useCallback(() => {
      capturedPhotosRef.current = [];
      setIsRecording(false);
      setIsProcessing(false);
      setCountdown(5);
    }, []),
  );

  useEffect(() => {
    const subscription = AppState.addEventListener('change', nextAppState => {
      appState.current = nextAppState;
      setIsAppActive(nextAppState === 'active');
    });
    return () => subscription.remove();
  }, []);

  useEffect(() => {
    if (!hasPermission) requestPermission();
  }, [hasPermission, requestPermission]);

  useEffect(() => {
    if (
      isCameraInitialized &&
      isFocused &&
      isAppActive &&
      !isRecording &&
      !isProcessing
    ) {
      if (capturedPhotosRef.current.length === 0) {
        setTimeout(() => startRecording(), 500);
      }
    }
  }, [isCameraInitialized, isFocused, isAppActive, isRecording, isProcessing]);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;

    if (isRecording) {
      captureFrame();

      interval = setInterval(() => {
        setCountdown(prev => {
          const nextCount = prev - 1;
          if (nextCount <= 0) {
            clearInterval(interval);
            setTimeout(() => stopRecording(), 0);
            return 0;
          }
          captureFrame();
          return nextCount;
        });
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRecording]);

  const captureFrame = async () => {
    if (cameraRef.current && isRecording) {
      try {
        const photo = await cameraRef.current.takePhoto({
          flash: 'off',
          enableShutterSound: false,
        });
        console.log('Captured photo:', photo.path);

        if (isImageResizerAvailable) {
          try {
            const resized = await ImageResizer.createResizedImage(
              photo.path,
              160,
              120,
              'JPEG',
              30,
            );
            console.log('Resized photo:', resized.uri);
            capturedPhotosRef.current.push(resized.uri);
          } catch (resizeError) {
            console.error(
              'ImageResizer failed, using original image:',
              resizeError,
            );
            capturedPhotosRef.current.push(photo.path);
          }
        } else {
          console.warn('ImageResizer not available, using original image');
          capturedPhotosRef.current.push(photo.path);
        }
      } catch (error) {
        console.error('Error capturing or resizing frame:', error);
      }
    }
  };

  const startRecording = () => {
    console.log('Starting Recording Sequence');
    setIsRecording(true);
    setCountdown(5);
    capturedPhotosRef.current = [];
  };

  const stopRecording = async () => {
    setIsRecording(false);
    setIsProcessing(true);
    console.log(
      'Finished capturing. Total images:',
      capturedPhotosRef.current.length,
    );

    try {
      if (capturedPhotosRef.current.length > 0) {
        await analyzeImagesWithOpenAI(capturedPhotosRef.current);
      } else {
        navigation.goBack();
      }
    } catch (error) {
      console.error('Error stopping recording:', error);
      navigation.goBack();
    } finally {
      setIsProcessing(false);
    }
  };

  const analyzeImagesWithOpenAI = async (imageUris: string[]) => {
    try {
      console.log(`Analyzing ${imageUris.length} images with OpenAI Vision`);

      const base64Images = await Promise.all(
        imageUris.map(async uri => {
          const base64 = await RNFS.readFile(uri, 'base64');
          return `data:image/jpeg;base64,${base64}`;
        }),
      );

      const messages = [
        {
          role: 'user',
          content: [
            {
              type: 'text',
              text: golfCoachPrompt,
            },
            ...base64Images.map(base64 => ({
              type: 'image_url',
              image_url: {
                url: base64,
                detail: 'low',
              },
            })),
          ],
        },
      ];

      const response = await fetch(`${apiURL}/api/v1/heygen/analyze-swing`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ messages }),
      });

      const result = await response.json();
      console.log(result);
      if (result.choices && result.choices.length > 0) {
        const content = result.choices[0].message.content;
        console.log('Analysis:', content);
        // @ts-ignore
        navigation.navigate('Result' as never, { result: content });
      } else {
        Toast.show({
          type: ALERT_TYPE.DANGER,
          title: 'Error',
          textBody: 'Error analyzing images. Please try again.',
        });
        navigation.goBack();
      }
    } catch (error) {
      Toast.show({
        type: ALERT_TYPE.DANGER,
        title: 'Error',
        textBody: 'Error analyzing images. Please try again.',
      });
      console.error('Error analyzing images with OpenAI:', error);
      navigation.goBack();
    }
  };

  if (device == null || !hasPermission) {
    return (
      <View className="flex-1 bg-black justify-center items-center">
        <Text className="text-white">Loading Camera...</Text>
      </View>
    );
  }

  const isActive = isFocused && isAppActive;

  return (
    <View className="flex-1 bg-black">
      <Camera
        ref={cameraRef}
        style={{ flex: 1 }}
        device={device}
        isActive={isActive}
        photo={true}
        onInitialized={() => setIsCameraInitialized(true)}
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

      {isProcessing && (
        <View className="absolute inset-0 bg-black/80 justify-center items-center z-50">
          <View className="items-center">
            {/* AI Loader Animation */}
            <View className="flex-row items-end mb-6">
              <View className="w-3 h-3 bg-emerald-400 rounded-full mx-1 animate-bounce" />
              <View className="w-3 h-3 bg-cyan-400 rounded-full mx-1 animate-bounce" />
              <View className="w-3 h-3 bg-indigo-400 rounded-full mx-1 animate-bounce" />
            </View>
            <Text className="text-white text-2xl font-extrabold mb-1 tracking-wide text-center animate-pulse">
              AI is analyzing your swing
            </Text>
            <Text className="text-cyan-200 text-base font-medium text-center mb-2">
              This may take a few moments...
            </Text>
            <Text className="text-gray-400 text-xs text-center mt-2">
              Please wait while our AI reviews your video
            </Text>
          </View>
        </View>
      )}

      <View className="absolute bottom-20 left-0 right-0 flex-row justify-center items-center gap-4 px-5">
        {isRecording && (
          <TouchableOpacity
            className="bg-amber-500 px-8 py-4 rounded-2xl shadow-lg active:scale-95 border-2 border-amber-400"
            onPress={() => stopRecording()}
            activeOpacity={0.8}
          >
            <Text className="text-white text-lg font-bold tracking-wide">
              ⏹ Stop Early
            </Text>
          </TouchableOpacity>
        )}

        {!isRecording && !isProcessing && (
          <TouchableOpacity
            className="bg-gray-700 px-8 py-4 rounded-2xl shadow-lg active:scale-95 border-2 border-gray-600"
            onPress={() => navigation.goBack()}
            activeOpacity={0.8}
          >
            <Text className="text-white text-lg font-bold tracking-wide">
              ✕ Close
            </Text>
          </TouchableOpacity>
        )}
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
