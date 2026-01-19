import '../../utils/polyfills';
import { View, Text, StyleSheet } from 'react-native';
import React, { useState, useEffect, useRef } from 'react';
import { avatarID, heygenAPIkey } from '../../utils/exports';
import { Room, RoomEvent, Track } from 'livekit-client';
import { VideoView, AudioSession } from '@livekit/react-native';
import Loading from '../../components/Loading';
import VoiceCapture from '../../components/VoiceCapture';

const Home = () => {
  const [isLoadingSession, setIsLoadingSession] = useState<boolean>(false);
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const [videoTrack, setVideoTrack] = useState<any>(null);
  const [isAvatarSpeaking, setIsAvatarSpeaking] = useState<boolean>(false);
  const [canUserSpeak, setCanUserSpeak] = useState<boolean>(false);

  const roomRef = useRef<Room | null>(null);
  const sessionIdRef = useRef<string | null>(null);

  useEffect(() => {
    getSessionListAndClose();
    AudioSession.startAudioSession();
    if (!isConnected) {
      createAvatarSession();
    }
    return () => {
      if (roomRef.current) {
        roomRef.current.disconnect();
      }
      AudioSession.stopAudioSession();
    };
  }, []);

  const getSessionListAndClose = async () => {
    try {
      const response = await fetch(`https://api.heygen.com/v1/streaming.list`, {
        method: 'GET',
        headers: {
          accept: 'application/json',
          'x-api-key': heygenAPIkey,
        },
      });
      const data = await response.json();

      if (data.data?.sessions && data.data.sessions.length > 0) {
        console.log('Closing existing sessions...');
        for (const session of data.data.sessions) {
          await fetch(`https://api.heygen.com/v1/streaming.stop`, {
            method: 'POST',
            headers: {
              accept: 'application/json',
              'x-api-key': heygenAPIkey,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              session_id: session.session_id,
            }),
          });
        }
        console.log('Closed all existing sessions');
      }
    } catch (error) {
      console.error('Error managing sessions:', error);
    }
  };

  const createAvatarSession = async () => {
    try {
      setIsLoadingSession(true);

      // Step 1: Create a new session
      const createResponse = await fetch(
        `https://api.heygen.com/v1/streaming.new`,
        {
          method: 'POST',
          headers: {
            accept: 'application/json',
            'x-api-key': heygenAPIkey,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            quality: 'high',
            voice: { rate: 1 },
            video_encoding: 'VP8',
            disable_idle_timeout: false,
            version: 'v2',
            stt_settings: { provider: 'deepgram', confidence: 0.55 },
            activity_idle_timeout: 120,
            // avatar_id: avatarID,
          }),
        },
      );

      const createData = await createResponse.json();
      console.log('Session created:', createData);

      if (createData.code !== 100 || !createData.data) {
        throw new Error(`Failed to create session: ${createData.message}`);
      }

      const { session_id, access_token, url } = createData.data;

      await startAvatarSession(session_id);
      await connectToLiveKit(url, access_token, session_id);
    } catch (error) {
      console.error('Error starting avatar session:', error);
    } finally {
      setIsLoadingSession(false);
    }
  };

  const startAvatarSession = async (session_id: string) => {
    try {
      sessionIdRef.current = session_id;
      setIsAvatarSpeaking(true);

      const response = await fetch(
        `https://api.heygen.com/v1/streaming.start`,
        {
          method: 'POST',
          headers: {
            accept: 'application/json',
            'x-api-key': heygenAPIkey,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            session_id: session_id,
            avatar_id: avatarID,
            script: {
              type: 'text',
              text: "Hello! Welcome to MyQ Golf Academy. I'm your AI golf coach, here to help you improve your game.",
            },
          }),
        },
      );

      const data = await response.json();
      console.log('Streaming started:', data);
    } catch (error) {
      console.error('Error starting avatar session:', error);
      setIsAvatarSpeaking(false);
    }
  };

  const connectToLiveKit = async (
    url: string,
    token: string,
    session_id: string,
  ) => {
    try {
      console.log('Connecting to LiveKit...', url);

      const room = new Room({
        adaptiveStream: true,
        dynacast: true,
      });

      roomRef.current = room;

      // Set up event listeners BEFORE connecting
      room.on(RoomEvent.Connected, () => {
        console.log('Connected to LiveKit room');
        setIsConnected(true);

        // Send greeting immediately after connection
        console.log('Sending initial greeting after connection...');
        setTimeout(() => {
          sendInitialGreeting(session_id);
        }, 2000);
      });

      room.on(RoomEvent.Disconnected, () => {
        console.log('Disconnected from LiveKit room');
        setIsConnected(false);
        setVideoTrack(null);
      });

      room.on(RoomEvent.TrackSubscribed, (track, publication, participant) => {
        console.log('Track subscribed:', track.kind, participant.identity);

        if (track.kind === Track.Kind.Video) {
          setVideoTrack(track);
          console.log('Video track set');
        }
      });

      room.on(RoomEvent.TrackUnsubscribed, track => {
        console.log('Track unsubscribed:', track.kind);
        if (track.kind === Track.Kind.Video) {
          setVideoTrack(null);
        }
      });

      room.on(RoomEvent.ParticipantConnected, participant => {
        console.log('Participant connected:', participant.identity);
      });

      // Add reconnection options
      room.on(RoomEvent.Reconnecting, () => {
        console.log('Reconnecting to room...');
      });

      room.on(RoomEvent.Reconnected, () => {
        console.log('Reconnected to room');
      });

      // Connect to the room
      await room.connect(url, token, {
        autoSubscribe: true,
      });
      console.log('Room connected successfully');
    } catch (error) {
      console.error('Error connecting to LiveKit:', error);
      setIsConnected(false);
    }
  };

  const sendInitialGreeting = async (session_id: string) => {
    try {
      console.log(session_id);
      setIsAvatarSpeaking(true);

      const response = await fetch(`https://api.heygen.com/v1/streaming.task`, {
        method: 'POST',
        headers: {
          accept: 'application/json',
          'x-api-key': heygenAPIkey,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          session_id: session_id,
          text: "Hello! Welcome to MyQ Golf Academy. I'm your AI golf coach, here to help you improve your game. Please say 'open camera' or 'I am ready' to start recording when you are ready.",
        }),
      });

      const data = await response.json();
      console.log('Initial greeting sent:', data);

      const words =
        "Hello! Welcome to MyQ Golf Academy. I'm your AI golf coach, here to help you improve your game. Please say 'open camera' or 'I am ready' to start recording when you are ready.".split(
          ' ',
        ).length;
      const estimatedDuration = (words / 150) * 60 * 1000;

      setTimeout(() => {
        setIsAvatarSpeaking(false);
        setCanUserSpeak(true);
        console.log('Avatar finished speaking, user can now speak');
      }, estimatedDuration + 1000);
    } catch (error) {
      console.error('Error sending initial greeting:', error);
      setIsAvatarSpeaking(false);
    }
  };

  return (
    <View className="flex-1 bg-[#f5f5f5] p-4">
      {isConnected && <Text style={styles.infoText}>● Session Active</Text>}
      {isAvatarSpeaking && (
        <Text style={styles.speakingText}>🎙️ Coach is speaking...</Text>
      )}
      {canUserSpeak && !isAvatarSpeaking && (
        <Text style={styles.readyText}>✓ Ready for your command</Text>
      )}
      <VoiceCapture
        shouldListen={canUserSpeak && !isAvatarSpeaking}
        onListeningChange={listening => console.log('Listening:', listening)}
      />
      <View className="w-full h-96 rounded-md overflow-hidden mb-4">
        {videoTrack ? (
          <VideoView
            style={{ width: '100%', height: '100%' }}
            videoTrack={videoTrack}
            objectFit="cover"
          />
        ) : (
          <View className="flex-1 items-center justify-center">
            <Text className="text-black text-md text-center py-5">
              {isLoadingSession ? (
                <Loading />
              ) : isConnected ? (
                'Waiting for video...'
              ) : (
                <Text className="text-red-500 font-bold">
                  Connection error Please refresh your screen!
                </Text>
              )}
            </Text>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  controls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    gap: 12,
  },
  button: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  startButton: {
    backgroundColor: '#10b981',
  },
  speakButton: {
    backgroundColor: '#3b82f6',
  },
  stopButton: {
    backgroundColor: '#ef4444',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  infoText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#10b981',
    marginBottom: 4,
  },
  infoTextSmall: {
    fontSize: 12,
    color: '#666',
  },
  speakingText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#f59e0b',
    marginBottom: 8,
    textAlign: 'center',
  },
  readyText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#10b981',
    marginBottom: 8,
    textAlign: 'center',
  },
});

export default Home;
