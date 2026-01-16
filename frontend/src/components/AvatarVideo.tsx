import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { RTCView } from '@livekit/react-native-webrtc';

interface AvatarVideoProps {
  mediaStream: any;
  style?: any;
}

/**
 * Component to display HeyGen avatar video stream
 * Uses LiveKit's RTCView for WebRTC stream rendering
 */
const AvatarVideo: React.FC<AvatarVideoProps> = ({ mediaStream, style }) => {
  const streamUrlRef = useRef<string | null>(null);

  useEffect(() => {
    if (mediaStream) {
      // Convert MediaStream to object URL for RTCView
      if (Platform.OS === 'web') {
        streamUrlRef.current = mediaStream;
      }
    }

    return () => {
      // Cleanup
      if (streamUrlRef.current) {
        streamUrlRef.current = null;
      }
    };
  }, [mediaStream]);

  if (!mediaStream) {
    return null;
  }

  return (
    <View style={[styles.container, style]}>
      <RTCView
        streamURL={mediaStream}
        style={styles.video}
        objectFit="cover"
        mirror={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: '100%',
    backgroundColor: '#000',
  },
  video: {
    width: '100%',
    height: '100%',
  },
});

export default AvatarVideo;
