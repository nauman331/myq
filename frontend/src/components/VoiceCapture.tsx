import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  TouchableOpacity,
  Platform,
  PermissionsAndroid,
} from 'react-native';
import Voice, {
  SpeechResultsEvent,
  SpeechErrorEvent,
} from '@react-native-community/voice';
import { useNavigation } from '@react-navigation/native';

const VoiceCapture: React.FC = () => {
  const navigation = useNavigation();
  const [results, setResults] = useState<string[]>([]);
  const [isListening, setIsListening] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [isInitialized, setIsInitialized] = useState<boolean>(false);

  useEffect(() => {
    initializeVoice();

    return () => {
      Voice.destroy().catch(err => console.log(err));
    };
  }, []);

  const initializeVoice = async () => {
    try {
      if (Platform.OS === 'android') {
        const permissionGranted = await requestPermissions();
        if (!permissionGranted) {
          setError('Microphone permission is required');
          return;
        }
      }

      // Set up event listeners
      Voice.onSpeechResults = onSpeechResults;
      Voice.onSpeechError = onSpeechError;
      Voice.onSpeechEnd = onSpeechEndHandler;
      Voice.onSpeechStart = () => {
        console.log('Speech started');
        setIsListening(true);
      };

      console.log('Voice module initialized');
      setIsInitialized(true);
    } catch (err) {
      console.error('Voice initialization error:', err);
      setError('Voice recognition not available on this device');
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
    }
  };

  const onSpeechError = (e: SpeechErrorEvent) => {
    setError(JSON.stringify(e.error));
    setIsListening(false);
  };

  const onSpeechEndHandler = () => {
    setIsListening(false);
  };

  const startListening = async () => {
    if (!isInitialized) {
      setError('Voice recognition is not initialized yet');
      return;
    }

    setResults([]);
    setError('');

    try {
      try {
        await Voice.stop();
      } catch (stopErr) {
        console.log('Stop error (expected if not running):', stopErr);
      }

      try {
        await Voice.cancel();
      } catch (cancelErr) {
        console.log('Cancel error (expected if not running):', cancelErr);
      }

      await new Promise(resolve => setTimeout(resolve, 100));

      await Voice.start('en-US');
      console.log('Voice recognition started');
      setIsListening(true);
    } catch (e: any) {
      console.error('Start listening error:', e);
      const errorMsg = e?.message || String(e);

      if (errorMsg.includes('null')) {
        setError('Voice module not available. Please restart the app.');
      } else {
        setError(`Failed to start: ${errorMsg}`);
      }
      setIsListening(false);
    }
  };

  const stopListening = async () => {
    try {
      await Voice.stop();
      setIsListening(false);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Voice Recognition</Text>
        <TouchableOpacity
          onPress={isListening ? stopListening : startListening}
          style={[styles.button, !isInitialized && styles.buttonDisabled]}
          disabled={!isInitialized}
        >
          <Text style={styles.buttonText}>
            {!isInitialized
              ? 'Initializing...'
              : isListening
                ? 'Stop Listening'
                : 'Start Listening'}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => navigation.navigate('Camera' as never)}
          style={[styles.button, styles.cameraButton]}
        >
          <Text style={styles.buttonText}>Record Golf Swing (10s)</Text>
        </TouchableOpacity>
        {results.length > 0 && (
          <View style={styles.resultsContainer}>
            <Text style={styles.resultsTitle}>Recognized Text:</Text>
            {results.map((result, index) => (
              <Text key={index} style={styles.resultText}>
                {result}
              </Text>
            ))}
          </View>
        )}
        {error ? <Text style={styles.errorText}>Error: {error}</Text> : null}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginBottom: 20,
  },
  cameraButton: {
    backgroundColor: '#10b981',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
  },
  buttonDisabled: {
    backgroundColor: '#ccc',
    opacity: 0.6,
  },
  resultsContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
  resultsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  resultText: {
    fontSize: 16,
    textAlign: 'center',
    marginVertical: 2,
  },
  errorText: {
    color: 'red',
    marginTop: 20,
  },
});

export default VoiceCapture;
