import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import Header from '../../components/Header';
import { MoveLeft } from 'lucide-react-native';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch } from '../../store/store';
import { sendTextToAvatarSession } from '../../store/slices/heygenSlice';
import HeygenSpeak from '../../components/HeygenSpeak';
import HeygenTextToVideo from '../../components/HeygenTextToVideo';

type ResultScreenRouteProp = RouteProp<
  {
    Result: { result: string };
  },
  'Result'
>;

const ResultScreen = () => {
  const navigation = useNavigation();
  const route = useRoute<ResultScreenRouteProp>();
  const { result } = route.params;
  const dispatch = useDispatch<AppDispatch>();
  const isConnected = useSelector((state: any) => state.heygen.isConnected);

  // Speak result after session is connected
  useEffect(() => {
    if (isConnected && result) {
      dispatch(sendTextToAvatarSession(result));
    }
  }, [isConnected, result, dispatch]);

  return (
    <SafeAreaView className="flex-1 bg-white">
      <Header onProfilePress={() => navigation.navigate('Profile')} />
      <View className="flex-row items-center p-4 border-b border-gray-200">
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          className="p-2 mr-2 bg-gray-100 rounded-full"
        >
          <MoveLeft size={24} color="#000" />
        </TouchableOpacity>
        <Text className="text-xl font-bold text-gray-900">Analysis Result</Text>
      </View>

      <HeygenSpeak text={result} speakOnMount={true} showVoiceCapture={false} />

      <HeygenTextToVideo />
    </SafeAreaView>
  );
};

export default ResultScreen;
