// import React, { useState, useEffect } from 'react';
// import {
//   StyleSheet,
//   Text,
//   View,
//   SafeAreaView,
//   TouchableOpacity,
//   Platform,
//   PermissionsAndroid,
// } from 'react-native';
// import Voice, {
//   SpeechResultsEvent,
//   SpeechErrorEvent,
// } from '@react-native-voice/voice';

// const VoiceCapture = () => {
//   const [results, setResults] = useState<string[]>([]);
//   const [isListening, setIsListening] = useState<boolean>(false);
//   const [error, setError] = useState<string>('');

//   useEffect(() => {
//     // Request permissions on Android
//     if (Platform.OS === 'android') {
//       requestPermissions();
//     }

//     // Initialize event handlers
//     Voice.onSpeechResults = onSpeechResults;
//     Voice.onSpeechError = onSpeechError;
//     Voice.onSpeechEnd = onSpeechEndHandler;

//     return () => {
//       // Remove event handlers on component unmount
//       Voice.destroy().catch(err => console.log(err));
//     };
//   }, []);

//   const requestPermissions = async () => {
//     if (Platform.OS === 'android') {
//       try {
//         const granted = await PermissionsAndroid.request(
//           PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
//           {
//             title: 'Microphone Permission',
//             message:
//               'This app needs access to your microphone for voice recognition.',
//             buttonNeutral: 'Ask Me Later',
//             buttonNegative: 'Cancel',
//             buttonPositive: 'OK',
//           },
//         );
//         if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
//           setError('Microphone permission denied');
//         }
//       } catch (err) {
//         console.error('Permission error:', err);
//       }
//     }
//   };

//   const onSpeechResults = (e: SpeechResultsEvent) => {
//     if (e.value) {
//       setResults(e.value);
//       console.log('Recognized results:', e);
//     }
//   };

//   const onSpeechError = (e: SpeechErrorEvent) => {
//     setError(JSON.stringify(e.error));
//     setIsListening(false);
//   };

//   const onSpeechEndHandler = () => {
//     setIsListening(false);
//   };

//   const startListening = async () => {
//     setResults([]);
//     setError('');
//     setIsListening(true);
//     try {
//       const res = await Voice.start('en-US');
//       console.log('Voice start result:', res);
//     } catch (e) {
//       console.error(e);
//       setError('Failed to start voice recognition');
//       setIsListening(false);
//     }
//   };

//   const stopListening = async () => {
//     try {
//       await Voice.stop();
//       setIsListening(false);
//     } catch (e) {
//       console.error(e);
//     }
//   };

//   return (
//     <SafeAreaView style={styles.container}>
//       <View style={styles.content}>
//         <Text style={styles.title}>Voice Recognition Example</Text>
//         <TouchableOpacity
//           onPress={isListening ? stopListening : startListening}
//           style={styles.button}
//         >
//           <Text style={styles.buttonText}>
//             {isListening ? 'Stop Listening' : 'Start Listening'}
//           </Text>
//         </TouchableOpacity>
//         {results.length > 0 && (
//           <View style={styles.resultsContainer}>
//             <Text style={styles.resultsTitle}>Recognized Text:</Text>
//             {results.map((result, index) => (
//               <Text key={index} style={styles.resultText}>
//                 {result}
//               </Text>
//             ))}
//           </View>
//         )}
//         {error ? <Text style={styles.errorText}>Error: {error}</Text> : null}
//       </View>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//   },
//   content: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: 20,
//   },
//   title: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     marginBottom: 20,
//   },
//   button: {
//     backgroundColor: '#007AFF',
//     paddingVertical: 12,
//     paddingHorizontal: 24,
//     borderRadius: 8,
//     marginBottom: 20,
//   },
//   buttonText: {
//     color: '#fff',
//     fontSize: 18,
//   },
//   resultsContainer: {
//     marginTop: 20,
//     alignItems: 'center',
//   },
//   resultsTitle: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 10,
//   },
//   resultText: {
//     fontSize: 16,
//     textAlign: 'center',
//     marginVertical: 2,
//   },
//   errorText: {
//     color: 'red',
//     marginTop: 20,
//   },
// });

// export default VoiceCapture;
