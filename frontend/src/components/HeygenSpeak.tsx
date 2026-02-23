import { View, Text, ActivityIndicator, TouchableOpacity } from 'react-native';
import React, { useEffect, useMemo } from 'react';
import { VideoView } from '@livekit/react-native';
import VoiceCapture from './VoiceCapture';
import { Video, RefreshCw } from 'lucide-react-native';
import { useSelector, useDispatch } from 'react-redux';
import type { AppDispatch, RootState } from '../store/store';
import {
  initializeHeygenSession,
  setDynamicText,
} from '../store/slices/heygenSlice';
import Loading from './Loading';
import { getLiveKitVideoTrack } from '../store/slices/heygenSlice';

interface HeygenSpeakProps {
  text: string;
  speakOnMount?: boolean;
  showVoiceCapture?: boolean;
  selectedCoach?: string;
}

const HeygenSpeak: React.FC<HeygenSpeakProps> = ({
  text,
  speakOnMount = false,
  showVoiceCapture = true,
  selectedCoach,
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const {
    isConnected,
    isAvatarSpeaking,
    canUserSpeak,
    isLoading,
    hasVideoTrack,
  } = useSelector((state: RootState) => state.heygen);

  const videoTrack = useMemo(() => getLiveKitVideoTrack(), [hasVideoTrack]);

  useEffect(() => {
    dispatch(setDynamicText(text));
    if (speakOnMount) {
      dispatch(initializeHeygenSession(selectedCoach));
    }
  }, [dispatch, text, speakOnMount, selectedCoach]);

  if (isLoading && !isConnected) {
    return <Loading />;
  }

  return (
    <View className="flex-1 bg-white px-4 pt-4">
      {/* Status Bar */}
      <View className="mb-2">
        {isLoading && (
          <View className="bg-yellow-50 px-3 py-2 rounded-lg border border-yellow-200 flex-row items-center justify-center">
            <ActivityIndicator
              size="small"
              color="#f59e42"
              style={{ marginRight: 6 }}
            />
            <Text className="text-yellow-700 font-medium text-sm">
              Loading...
            </Text>
          </View>
        )}

        {isAvatarSpeaking && !isLoading && (
          <View className="bg-amber-50 px-3 py-2 rounded-lg border border-amber-200">
            <Text className="text-amber-700 font-medium text-sm text-center">
              🎙️ Coach is speaking...
            </Text>
          </View>
        )}

        {isConnected && !isLoading && !isAvatarSpeaking && !canUserSpeak && (
          <View className="bg-green-50 px-3 py-2 rounded-lg border border-green-200">
            <Text className="text-green-700 font-medium text-sm text-center">
              ● Session Active
            </Text>
          </View>
        )}
      </View>

      {/* Voice Capture */}
      {showVoiceCapture && !isLoading && canUserSpeak && !isAvatarSpeaking && (
        <VoiceCapture
          shouldListen={canUserSpeak && !isAvatarSpeaking}
          onListeningChange={(listening: boolean) => {
            console.log('Listening:', listening);
          }}
        />
      )}

      {/* Video Container */}
      <View className="w-full flex-1 rounded-xl overflow-hidden">
        {videoTrack ? (
          <VideoView
            style={{ width: '100%', height: '90%' }}
            videoTrack={videoTrack as any}
            objectFit="contain"
          />
        ) : (
          <View className="flex-1 items-center justify-center bg-gray-50">
            {isLoading ? (
              <View className="items-center justify-center flex-1">
                <ActivityIndicator size="large" color="#f59e42" />
                <Text className="text-yellow-700 font-semibold text-center mt-4">
                  Loading avatar session...
                </Text>
              </View>
            ) : isConnected ? (
              <View className="items-center">
                <Video color="#3b82f6" size={48} />
                <Text className="text-gray-600 text-base font-semibold mt-4">
                  Waiting for video...
                </Text>
              </View>
            ) : (
              <View className="items-center px-6">
                <RefreshCw color="#ef4444" size={48} />
                <Text className="text-red-500 font-bold text-lg text-center mt-4">
                  Connection error
                </Text>
                <TouchableOpacity
                  className="mt-4 bg-red-500 px-4 py-2 rounded-lg"
                  onPress={() => dispatch(initializeHeygenSession())}
                >
                  <Text className="text-white font-semibold">Retry</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        )}
      </View>
    </View>
  );
};

export default HeygenSpeak;
