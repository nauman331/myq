import { View, Text, ActivityIndicator, TouchableOpacity } from 'react-native';
import React, { useEffect } from 'react';
import { VideoView } from '@livekit/react-native';
import VoiceCapture from './VoiceCapture';
import { Video, RefreshCw } from 'lucide-react-native';
import { useSelector, useDispatch } from 'react-redux';
import { AppDispatch, RootState } from '../store/store';
import {
  initializeHeygenSession,
  setDynamicText,
} from '../store/slices/heygenSlice';
import Loading from './Loading';

interface HeygenSpeakProps {
  text: string;
  speakOnMount?: boolean;
  showVoiceCapture?: boolean;
}

const HeygenSpeak: React.FC<HeygenSpeakProps> = ({
  text,
  speakOnMount = false,
  showVoiceCapture = true,
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const { isConnected, videoTrack, isAvatarSpeaking, canUserSpeak, isLoading } =
    useSelector((state: RootState) => state.heygen);

  useEffect(() => {
    dispatch(setDynamicText(text));
    if (speakOnMount) {
      dispatch(initializeHeygenSession());
    }
  }, [text, speakOnMount]);

  if (isLoading && !isConnected) {
    return <Loading />;
  }

  return (
    <View className="flex-1 bg-white px-4 pt-4">
      {/* Compact Status Bar */}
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

      {/* Voice Capture - Compact */}
      {showVoiceCapture && !isLoading && canUserSpeak && !isAvatarSpeaking && (
        <View className="mb-2">
          <VoiceCapture
            shouldListen={canUserSpeak && !isAvatarSpeaking}
            onListeningChange={listening => {
              console.log('Listening:', listening);
            }}
          />
        </View>
      )}

      {/* Video Container */}
      <View className="w-full flex-1 rounded-xl overflow-hidden border border-gray-300 shadow-sm">
        {videoTrack ? (
          <VideoView
            style={{ width: '100%', height: '90%' }}
            videoTrack={videoTrack}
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
