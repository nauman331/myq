import '../../utils/polyfills'
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import React, { useState, useEffect, useRef } from 'react'
import { avatarID, heygenAPIkey } from '../../utils/exports'
import { Room, RoomEvent, Track } from 'livekit-client'
import { VideoView, AudioSession } from '@livekit/react-native'

const Home = () => {
  const [isLoadingSession, setIsLoadingSession] = useState<boolean>(false);
  const [isLoadingSpeaking, setIsLoadingSpeaking] = useState<boolean>(false);
  const [sessionID, setSessionID] = useState<string>("");
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const [videoTrack, setVideoTrack] = useState<any>(null);
  
  const roomRef = useRef<Room | null>(null);

  useEffect(() => {
    // Clean up any existing sessions on mount
    getSessionListAndClose();
    
    // Setup audio session for React Native
    AudioSession.startAudioSession();
    
    return () => {
      if (roomRef.current) {
        roomRef.current.disconnect();
      }
      AudioSession.stopAudioSession();
    };
  }, []);

  const getSessionListAndClose = async() => {
    try {
      const response = await fetch(`https://api.heygen.com/v1/streaming.list`, {
        method: 'GET',
        headers: {
           accept: "application/json",
           "x-api-key": heygenAPIkey
        }
      });
      const data = await response.json();
      
      if (data.data?.sessions && data.data.sessions.length > 0) {
        console.log('Closing existing sessions...');
        for (const session of data.data.sessions) {
          await fetch(`https://api.heygen.com/v1/streaming.stop`, {
            method: 'POST',
            headers: {
               accept: "application/json",
               "x-api-key": heygenAPIkey,
               "Content-Type": "application/json"
            },
            body: JSON.stringify({
              session_id: session.session_id
            })
          });
        }
        console.log('Closed all existing sessions');
      }
    } catch (error) {
      console.error('Error managing sessions:', error);
    }
  };

const createAvatarSession = async() => {
  try {
    setIsLoadingSession(true);
    
    // Step 1: Create a new session
    const createResponse = await fetch(`https://api.heygen.com/v1/streaming.new`, {
      method: 'POST',
      headers: {
         accept: "application/json",
         "x-api-key": heygenAPIkey,
         "Content-Type": "application/json"
      },
      body: JSON.stringify({
        quality: "high",
        voice: {rate: 1},
        video_encoding: "VP8",
        disable_idle_timeout: false,
        version: "v2",
        stt_settings: {provider: "deepgram", confidence: 0.55},
        activity_idle_timeout: 120,
      })
    });
    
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

const startAvatarSession = async(session_id: string) => {
  try {
    const response = await fetch(`https://api.heygen.com/v1/streaming.start`, {
      method: 'POST',
      headers: {
         accept: "application/json",
         "x-api-key": heygenAPIkey,
          "Content-Type": "application/json"
      },
      body: JSON.stringify({
        session_id: session_id,
        avatar_id: avatarID,
        script: {
          type: "text",
          text: "Hello! Welcome to MyQ Golf Academy. I'm your AI golf coach, here to help you improve your game."
        }
      })
    });
    
    const data = await response.json();
    console.log('Streaming started:', data);
  } catch (error) {
    console.error('Error starting avatar session:', error);
  }
};

const connectToLiveKit = async(url: string, token: string, session_id: string) => {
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

    room.on(RoomEvent.TrackUnsubscribed, (track) => {
      console.log('Track unsubscribed:', track.kind);
      if (track.kind === Track.Kind.Video) {
        setVideoTrack(null);
      }
    });

    room.on(RoomEvent.ParticipantConnected, (participant) => {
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

const sendInitialGreeting = async(session_id: string) => {
  try {
    console.log(session_id)
    const response = await fetch(`https://api.heygen.com/v1/streaming.task`, {
      method: 'POST',
      headers: {
         accept: "application/json",
         "x-api-key": heygenAPIkey,
         "Content-Type": "application/json"
      },
      body: JSON.stringify({
        session_id: session_id,
        text: "Hello! Welcome to MyQ Golf Academy. I'm your AI golf coach, here to help you improve your game."
      })
    });
    
    const data = await response.json();
    console.log('Initial greeting sent:', data);
    
  } catch (error) {
    console.error('Error sending initial greeting:', error);
  }
};

  const makeAvatarSpeak = async() => {
    try {
      if (!sessionID) {
        console.log('No active session');
        return;
      }
      
      setIsLoadingSpeaking(true);
      
      const response = await fetch(`https://api.heygen.com/v1/streaming.task`, {
        method: 'POST',
        headers: {
           accept: "application/json",
           "x-api-key": heygenAPIkey,
           "Content-Type": "application/json"
        },
        body: JSON.stringify({
          session_id: sessionID, 
          text: "Hello! Welcome to MyQ Golf Academy. I'm your AI golf coach, here to help you improve your game. What would you like to work on today?"
        })
      });
      
      const data = await response.json();
      console.log('Task response:', data);
      
      if (data.code !== 100) {
        throw new Error(`Failed to send task: ${data.message}`);
      }
      
    } catch (error) {
      console.error('Error making avatar speak:', error);
    } finally {
      setIsLoadingSpeaking(false);
    }
  };

  const stopSession = async() => {
    try {
      if (sessionID) {
        const response = await fetch(`https://api.heygen.com/v1/streaming.stop`, {
          method: 'POST',
          headers: {
             accept: "application/json",
             "x-api-key": heygenAPIkey,
             "Content-Type": "application/json"
          },
          body: JSON.stringify({
            session_id: sessionID
          })
        });
        
        const data = await response.json();
        console.log('Session stopped:', data);
      }
      
      if (roomRef.current) {
        roomRef.current.disconnect();
      }
      
      setSessionID("");
      setIsConnected(false);
      setVideoTrack(null);
      
    } catch (error) {
      console.error('Error stopping session:', error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>AI Golf Coach</Text>
      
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
              {isLoadingSession 
                ? 'Starting avatar session...' 
                : isConnected 
                ? 'Waiting for video...'
                : 'Start a session to see your coach'}
            </Text>
          </View>
        )}
      </View>

      {/* Control Buttons */}
      <View style={styles.controls}>
        {!isConnected ? (
          <TouchableOpacity 
            style={[styles.button, styles.startButton]}
            onPress={createAvatarSession}
            disabled={isLoadingSession}
          >
            <Text style={styles.buttonText}>
              {isLoadingSession ? 'Starting...' : 'Start Session'}
            </Text>
          </TouchableOpacity>
        ) : (
          <>
            <TouchableOpacity 
              style={[styles.button, styles.speakButton]}
              onPress={makeAvatarSpeak}
              disabled={isLoadingSpeaking}
            >
              <Text style={styles.buttonText}>
                {isLoadingSpeaking ? 'Speaking...' : 'Make Coach Speak'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.button, styles.stopButton]}
              onPress={stopSession}
            >
              <Text style={styles.buttonText}>Stop Session</Text>
            </TouchableOpacity>
          </>
        )}
      </View>

      {/* Session Info */}
      {isConnected && (
        <View style={styles.sessionInfo}>
          <Text style={styles.infoText}>● Session Active</Text>
          <Text style={styles.infoTextSmall}>ID: {sessionID.substring(0, 8)}...</Text>
        </View>
      )}
    </View>
  )
}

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
  sessionInfo: {
    marginTop: 20,
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 8,
    alignItems: 'center',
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

export default Home
