import React, { useState, useEffect } from 'react';
import { Text, View, Platform, PermissionsAndroid } from 'react-native';
import Voice, {
  SpeechResultsEvent,
  SpeechErrorEvent,
} from '@react-native-voice/voice';
import { useNavigation } from '@react-navigation/native';

interface VoiceCaptureProps {
  shouldListen: boolean;
  onListeningChange?: (isListening: boolean) => void;
}

const VoiceCapture: React.FC<VoiceCaptureProps> = ({
  shouldListen,
  onListeningChange,
}) => {
  const navigation = useNavigation();
  const [results, setResults] = useState<string[]>([]);
  const [isListening, setIsListening] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [isInitialized, setIsInitialized] = useState<boolean>(false);

  useEffect(() => {
    initializeVoice();
    return () => {
      stopListening();
      if (Voice && typeof Voice.destroy === 'function') {
        Voice.destroy().catch(err => console.log('Destroy error:', err));
      }
    };
  }, []);

  useEffect(() => {
    if (shouldListen && isInitialized && !isListening) {
      startListening();
    } else if (!shouldListen && isListening) {
      stopListening();
    }
  }, [shouldListen, isInitialized]);

  const initializeVoice = async () => {
    try {
      const hasNativeMethods =
        Voice && Voice.start && typeof Voice.start === 'function';

      if (!hasNativeMethods) {
        console.error('Voice native module is not properly loaded');
        setError(
          'Voice module not loaded. Please rebuild the app: stop Metro, run "cd android && ./gradlew clean" (Android) or "cd ios && pod install" (iOS), then rebuild.',
        );
        return;
      }

      if (Platform.OS === 'android') {
        const permissionGranted = await requestPermissions();
        if (!permissionGranted) {
          setError('Microphone permission is required');
          return;
        }
      }

      Voice.onSpeechResults = onSpeechResults;
      Voice.onSpeechError = onSpeechError;
      Voice.onSpeechEnd = onSpeechEndHandler;
      Voice.onSpeechStart = () => {
        setIsListening(true);
        onListeningChange?.(true);
      };

      console.log('Voice module initialized');
      setIsInitialized(true);
    } catch (err) {
      console.error('Voice initialization error:', err);
      setError('Voice recognition not available. Please rebuild the app.');
    }
  };

  const requestPermissions = async (): Promise<boolean> => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
          {
            title: 'Microphone Permission',
            message:
              'This app needs access to your microphone for voice recognition.',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          },
        );
        if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
          setError('Microphone permission denied');
          return false;
        }
        return true;
      } catch (err) {
        console.error('Permission error:', err);
        return false;
      }
    }
    return true;
  };

  const onSpeechResults = (e: SpeechResultsEvent) => {
    if (e.value) {
      setResults(e.value);
      console.log('Recognized results:', e);
      const recognizedText = e.value.join(' ').toLowerCase();
      if (
        recognizedText.includes('open camera') ||
        recognizedText.includes('ready')
      ) {
        console.log('Trigger phrase detected, navigating to camera...');
        navigation.navigate('Camera' as never);
      }
    }
  };

  const onSpeechError = (e: SpeechErrorEvent) => {
    setError(JSON.stringify(e.error));
    setIsListening(false);
    onListeningChange?.(false);
  };

  const onSpeechEndHandler = () => {
    setIsListening(false);
    onListeningChange?.(false);
  };

  const startListening = async () => {
    if (!isInitialized) {
      setError('Voice recognition is not initialized. Please rebuild the app.');
      return;
    }

    setResults([]);
    setError('');

    try {
      await Voice.start('en-US');
      console.log('Voice recognition started');
      setIsListening(true);
    } catch (e: any) {
      console.error('Start listening error:', e);
      const errorMsg = e?.message || String(e);

      if (errorMsg.includes('null') || errorMsg.includes('Speech')) {
        setError('Voice module not properly linked. Rebuild required.');
        setIsInitialized(false);
      } else {
        setError(`Failed to start: ${errorMsg}`);
      }
      setIsListening(false);
    }
  };

  const stopListening = async () => {
    if (!isInitialized) {
      setIsListening(false);
      return;
    }

    try {
      await Voice.stop();
      setIsListening(false);
    } catch (e: any) {
      console.error('Stop error:', e);
      setIsListening(false);
      if (e?.message?.includes('null')) {
        setError('Voice module disconnected. Please rebuild the app.');
        setIsInitialized(false);
      }
    }
  };

  return (
    <View className="w-full items-center mb-4">
      <View className="items-center w-full">
        {shouldListen && isInitialized && (
          <View className="bg-blue-50 px-6 py-4 rounded-2xl border-2 border-blue-200 mb-4 shadow-sm">
            <Text className="text-sm text-blue-950 font-semibold text-center">
              💬 Say "open camera" or "I am ready"
            </Text>
          </View>
        )}
        {results.length > 0 && (
          <View className="mt-2 items-center bg-purple-50 p-5 rounded-2xl border-2 border-purple-200 shadow-md w-full">
            <Text className="text-lg font-bold mb-3 text-purple-800">
              💬 You said:
            </Text>
            {results.map((result, index) => (
              <View
                key={index}
                className="bg-white px-5 py-3 rounded-2xl mb-2 shadow-sm border border-purple-100 w-full"
              >
                <Text className="text-base text-center text-gray-800 font-medium">
                  {result}
                </Text>
              </View>
            ))}
          </View>
        )}
        {error ? (
          <View className="mt-4 bg-red-50 px-5 py-4 rounded-2xl border-2 border-red-200 shadow-sm">
            <Text className="text-red-600 text-sm font-semibold text-center">
              ⚠️ {error}
            </Text>
          </View>
        ) : null}
      </View>
    </View>
  );
};

export default VoiceCapture;
