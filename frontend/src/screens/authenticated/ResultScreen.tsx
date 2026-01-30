import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { MoveLeft } from 'lucide-react-native';
import HeygenSpeak from '../../components/HeygenSpeak';
import { openAIAPIKey } from '../../utils/exports';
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

  return (
    <SafeAreaView className="flex-1 bg-white">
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
