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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, speakOnMount]);

  if (isLoading && !isConnected) {
    return <Loading />;
  }

  return (
    <View className="flex-1 bg-blue-950">
      {/* Header */}
      <View className="px-6 pt-12 pb-6">
        <View className="items-center">
          <Text className="text-3xl font-bold text-white mb-2">
            AI Golf Coach
          </Text>
          <Text className="text-lg text-sky-200">
            Your personal swing analyzer
          </Text>
        </View>
      </View>

      {/* Content Card */}
      <View className="flex-1 bg-white rounded-t-[32px] px-6 pt-6">
        {/* Status Indicators */}
        <View className="mb-4">
          {isLoading && (
            <View className="bg-yellow-50 px-4 py-3 rounded-2xl border border-yellow-200 mb-2 flex-row items-center justify-center">
              <ActivityIndicator
                size="small"
                color="#f59e42"
                style={{ marginRight: 8 }}
              />
              <Text className="text-yellow-700 font-semibold text-center">
                Loading avatar session...
              </Text>
            </View>
          )}
          {isConnected && !isLoading && (
            <View className="bg-green-50 px-4 py-3 rounded-2xl border border-green-200 mb-2">
              <Text className="text-green-700 font-semibold text-center">
                ● Session Active
              </Text>
            </View>
          )}
          {isAvatarSpeaking && !isLoading && (
            <View className="bg-amber-50 px-4 py-3 rounded-2xl border border-amber-200 mb-2">
              <Text className="text-amber-700 font-semibold text-center">
                🎙️ Coach is speaking...
              </Text>
            </View>
          )}
          {canUserSpeak &&
            !isAvatarSpeaking &&
            !isLoading &&
            showVoiceCapture && (
              <View className="bg-blue-50 px-4 py-3 rounded-2xl border border-blue-200 mb-2">
                <Text className="text-blue-700 font-semibold text-center">
                  ✓ Ready for your command
                </Text>
              </View>
            )}
        </View>

        {/* Voice Capture */}
        {showVoiceCapture && !isLoading && (
          <VoiceCapture
            shouldListen={canUserSpeak && !isAvatarSpeaking}
            onListeningChange={listening => {
              console.log('Listening:', listening);
            }}
          />
        )}

        {/* Video Container */}
        <View className="w-full h-96 rounded-2xl overflow-hidden mb-4 border-2 border-gray-200 shadow-lg">
          {videoTrack ? (
            <VideoView
              style={{ width: '100%', height: '100%' }}
              videoTrack={videoTrack}
              objectFit="cover"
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
    </View>
  );
};

export default HeygenSpeak;
