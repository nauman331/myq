// import '../../utils/polyfills';
// import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
// import React, { useState, useEffect, useRef } from 'react';
// import { avatarID, heygenAPIkey } from '../../utils/exports';
// import { Room, RoomEvent, Track } from 'livekit-client';
// import { VideoView, AudioSession } from '@livekit/react-native';
// import Loading from '../../components/Loading';
// import VoiceCapture from '../../components/VoiceCapture';
// import { Video, Mic, RefreshCw } from 'lucide-react-native';

// const Home = () => {
//   const [isLoadingSession, setIsLoadingSession] = useState<boolean>(false);
//   const [isConnected, setIsConnected] = useState<boolean>(false);
//   const [videoTrack, setVideoTrack] = useState<any>(null);
//   const [isAvatarSpeaking, setIsAvatarSpeaking] = useState<boolean>(false);
//   const [canUserSpeak, setCanUserSpeak] = useState<boolean>(false);

//   const roomRef = useRef<Room | null>(null);
//   const sessionIdRef = useRef<string | null>(null);

//   useEffect(() => {
//     const initializeSession = async () => {
//       await getSessionListAndClose();
//       AudioSession.startAudioSession();
//       if (!isConnected) {
//         await createAvatarSession();
//       }
//     };

//     initializeSession();

//     return () => {
//       if (roomRef.current) {
//         roomRef.current.disconnect();
//       }
//       AudioSession.stopAudioSession();
//     };
//   }, []);

//   const getSessionListAndClose = async () => {
//     try {
//       const response = await fetch(`https://api.heygen.com`, {
//         method: 'GET',
//         headers: { 'x-api-key': heygenAPIkey },
//       });
//       const data = await response.json();

//       if (data.data?.sessions?.length > 0) {
//         for (const session of data.data.sessions) {
//           if (session.status !== 'closed') {
//             await fetch(`https://api.heygen.com/v1/streaming.stop`, {
//               method: 'POST',
//               headers: {
//                 'x-api-key': heygenAPIkey,
//                 'Content-Type': 'application/json',
//               },
//               body: JSON.stringify({ session_id: session.session_id }),
//             });
//           }
//         }
//         await new Promise(resolve => setTimeout(resolve, 3000));
//       }
//     } catch (error) {
//       console.error(error);
//     }
//   };

//   const createAvatarSession = async () => {
//     try {
//       setIsLoadingSession(true);

//       const createResponse = await fetch(
//         `https://api.heygen.com/v1/streaming.new`,
//         {
//           method: 'POST',
//           headers: {
//             accept: 'application/json',
//             'x-api-key': heygenAPIkey,
//             'Content-Type': 'application/json',
//           },
//           body: JSON.stringify({
//             quality: 'high',
//             voice: { rate: 1 },
//             video_encoding: 'VP8',
//             disable_idle_timeout: false,
//             version: 'v2',
//             stt_settings: { provider: 'deepgram', confidence: 0.55 },
//             activity_idle_timeout: 120,
//             // avatar_id: avatarID,
//           }),
//         },
//       );

//       const createData = await createResponse.json();
//       console.log('Session created:', createData);

//       if (createData.code !== 100 || !createData.data) {
//         throw new Error(`Failed to create session: ${createData.message}`);
//       }

//       const { session_id, access_token, url } = createData.data;

//       await startAvatarSession(session_id);
//       await connectToLiveKit(url, access_token, session_id);
//     } catch (error) {
//       console.error('Error starting avatar session:', error);
//     } finally {
//       setIsLoadingSession(false);
//     }
//   };

//   const startAvatarSession = async (session_id: string) => {
//     try {
//       sessionIdRef.current = session_id;
//       setIsAvatarSpeaking(true);

//       const response = await fetch(
//         `https://api.heygen.com/v1/streaming.start`,
//         {
//           method: 'POST',
//           headers: {
//             accept: 'application/json',
//             'x-api-key': heygenAPIkey,
//             'Content-Type': 'application/json',
//           },
//           body: JSON.stringify({
//             session_id: session_id,
//             avatar_id: avatarID,
//             script: {
//               type: 'text',
//               text: "Hello! Welcome to MyQ Golf Academy. I'm your AI golf coach, here to help you improve your game.",
//             },
//           }),
//         },
//       );

//       const data = await response.json();
//       console.log('Streaming started:', data);
//     } catch (error) {
//       console.error('Error starting avatar session:', error);
//       setIsAvatarSpeaking(false);
//     }
//   };

//   const connectToLiveKit = async (
//     url: string,
//     token: string,
//     session_id: string,
//   ) => {
//     try {
//       console.log('Connecting to LiveKit...', url);

//       const room = new Room({
//         adaptiveStream: true,
//         dynacast: true,
//       });

//       roomRef.current = room;

//       // Set up event listeners BEFORE connecting
//       room.on(RoomEvent.Connected, () => {
//         console.log('Connected to LiveKit room');
//         setIsConnected(true);

//         // Send greeting immediately after connection
//         console.log('Sending initial greeting after connection...');
//         setTimeout(() => {
//           sendInitialGreeting(session_id);
//         }, 2000);
//       });

//       room.on(RoomEvent.Disconnected, () => {
//         console.log('Disconnected from LiveKit room');
//         setIsConnected(false);
//         setVideoTrack(null);
//       });

//       room.on(RoomEvent.TrackSubscribed, (track, publication, participant) => {
//         console.log('Track subscribed:', track.kind, participant.identity);

//         if (track.kind === Track.Kind.Video) {
//           setVideoTrack(track);
//           console.log('Video track set');
//         }
//       });

//       room.on(RoomEvent.TrackUnsubscribed, track => {
//         console.log('Track unsubscribed:', track.kind);
//         if (track.kind === Track.Kind.Video) {
//           setVideoTrack(null);
//         }
//       });

//       room.on(RoomEvent.ParticipantConnected, participant => {
//         console.log('Participant connected:', participant.identity);
//       });

//       // Add reconnection options
//       room.on(RoomEvent.Reconnecting, () => {
//         console.log('Reconnecting to room...');
//       });

//       room.on(RoomEvent.Reconnected, () => {
//         console.log('Reconnected to room');
//       });

//       // Connect to the room
//       await room.connect(url, token, {
//         autoSubscribe: true,
//       });
//       console.log('Room connected successfully');
//     } catch (error) {
//       console.error('Error connecting to LiveKit:', error);
//       setIsConnected(false);
//     }
//   };

//   const sendInitialGreeting = async (session_id: string) => {
//     try {
//       console.log(session_id);
//       setIsAvatarSpeaking(true);

//       const response = await fetch(`https://api.heygen.com/v1/streaming.task`, {
//         method: 'POST',
//         headers: {
//           accept: 'application/json',
//           'x-api-key': heygenAPIkey,
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({
//           session_id: session_id,
//           text: "Hello! Welcome to MyQ Golf Academy. I'm your AI golf coach, here to help you improve your game. Please say 'open camera' or 'I am ready' to start recording when you are ready.",
//         }),
//       });

//       const data = await response.json();
//       console.log('Initial greeting sent:', data);

//       const words =
//         "Hello! Welcome to MyQ Golf Academy. I'm your AI golf coach, here to help you improve your game. Please say 'open camera' or 'I am ready' to start recording when you are ready.".split(
//           ' ',
//         ).length;
//       const estimatedDuration = (words / 150) * 60 * 1000;

//       setTimeout(() => {
//         setIsAvatarSpeaking(false);
//         setCanUserSpeak(true);
//         console.log('Avatar finished speaking, user can now speak');
//       }, estimatedDuration + 1000);
//     } catch (error) {
//       console.error('Error sending initial greeting:', error);
//       setIsAvatarSpeaking(false);
//     }
//   };

//   return (
//     <View className="flex-1 bg-blue-950">
//       {/* Header */}
//       <View className="px-6 pt-12 pb-6">
//         <View className="items-center">
//           <Text className="text-3xl font-bold text-white mb-2">
//             AI Golf Coach
//           </Text>
//           <Text className="text-lg text-sky-200">
//             Your personal swing analyzer
//           </Text>
//         </View>
//       </View>

//       {/* Content Card */}
//       <View className="flex-1 bg-white rounded-t-[32px] px-6 pt-6">
//         {/* Status Indicators */}
//         <View className="mb-4">
//           {isConnected && (
//             <View className="bg-green-50 px-4 py-3 rounded-2xl border border-green-200 mb-2">
//               <Text className="text-green-700 font-semibold text-center">
//                 ● Session Active
//               </Text>
//             </View>
//           )}
//           {isAvatarSpeaking && (
//             <View className="bg-amber-50 px-4 py-3 rounded-2xl border border-amber-200 mb-2">
//               <Text className="text-amber-700 font-semibold text-center">
//                 🎙️ Coach is speaking...
//               </Text>
//             </View>
//           )}
//           {canUserSpeak && !isAvatarSpeaking && (
//             <View className="bg-blue-50 px-4 py-3 rounded-2xl border border-blue-200 mb-2">
//               <Text className="text-blue-700 font-semibold text-center">
//                 ✓ Ready for your command
//               </Text>
//             </View>
//           )}
//         </View>

//         {/* Voice Capture */}
//         <VoiceCapture
//           shouldListen={canUserSpeak && !isAvatarSpeaking}
//           onListeningChange={listening => console.log('Listening:', listening)}
//         />

//         {/* Video Container */}
//         <View className="w-full h-96 rounded-2xl overflow-hidden mb-4 border-2 border-gray-200 shadow-lg">
//           {videoTrack ? (
//             <VideoView
//               style={{ width: '100%', height: '100%' }}
//               videoTrack={videoTrack}
//               objectFit="cover"
//             />
//           ) : (
//             <View className="flex-1 items-center justify-center bg-gray-50">
//               {isLoadingSession ? (
//                 <Loading />
//               ) : isConnected ? (
//                 <View className="items-center">
//                   <Video color="#3b82f6" size={48} />
//                   <Text className="text-gray-600 text-base font-semibold mt-4">
//                     Waiting for video...
//                   </Text>
//                 </View>
//               ) : (
//                 <View className="items-center px-6">
//                   <RefreshCw color="#ef4444" size={48} />
//                   <Text className="text-red-500 font-bold text-lg text-center mt-4">
//                     Connection error
//                   </Text>
//                   <Text className="text-gray-600 text-center mt-2">
//                     Please refresh your screen
//                   </Text>
//                 </View>
//               )}
//             </View>
//           )}
//         </View>
//       </View>
//     </View>
//   );
// };

// export default Home;

import { Text } from 'react-native';

const Home = () => {
  return <Text>Home Screen</Text>;
};
export default Home;
