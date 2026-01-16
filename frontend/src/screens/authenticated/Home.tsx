import '../../utils/polyfills';
import { View, Text, StyleSheet, TouchableHighlight } from 'react-native';
import React, { useState, useEffect, useRef } from 'react';
import { avatarID, heygenAPIkey } from '../../utils/exports';
import { Room, RoomEvent, Track } from 'livekit-client';
import { VideoView, AudioSession } from '@livekit/react-native';
import Loading from '../../components/Loading';
import VoiceCapture from '../../components/VoiceCapture';

const Home = () => {
  const [isLoadingSession, setIsLoadingSession] = useState<boolean>(false);
  const [sessionID, setSessionID] = useState<string>('');
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const [videoTrack, setVideoTrack] = useState<any>(null);

  const roomRef = useRef<Room | null>(null);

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
          }),
        },
      );

      const createData = await createResponse.json();
      console.log('Session created:', createData);

      if (createData.code !== 100 || !createData.data) {
        throw new Error(`Failed to create session: ${createData.message}`);
      }

      const { session_id, access_token, url } = createData.data;
      setSessionID(session_id);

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
      const response = await fetch(`https://api.heygen.com/v1/streaming.task`, {
        method: 'POST',
        headers: {
          accept: 'application/json',
          'x-api-key': heygenAPIkey,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          session_id: session_id,
          text: "Hello! Welcome to MyQ Golf Academy. I'm your AI golf coach, here to help you improve your game.",
        }),
      });

      const data = await response.json();
      console.log('Initial greeting sent:', data);
    } catch (error) {
      console.error('Error sending initial greeting:', error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>AI Golf Coach</Text>
      {isConnected && <Text style={styles.infoText}>● Session Active</Text>}
      <VoiceCapture />
      {/* Avatar Video Display */}
      <View style={styles.videoContainer}>
        {videoTrack ? (
          <VideoView
            style={styles.video}
            videoTrack={videoTrack}
            objectFit="cover"
          />
        ) : (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>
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
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 20,
    textAlign: 'center',
  },
  videoContainer: {
    width: '100%',
    height: 400,
    backgroundColor: '#000',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 24,
  },
  video: {
    width: '100%',
    height: '100%',
  },
  placeholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
  },
  placeholderText: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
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
});

export default Home;
