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

  const VideoGenerate = async () => {
    const prompt = `Create a short motivational video script based on the following golf swing analysis result: ${result}. The script should encourage the golfer to improve their swing and provide actionable tips. Keep it under 100 words.`;

    try {
      const response = await fetch('https://api.openai.com/v1/videos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${openAIAPIKey}`,
        },
        body: JSON.stringify({ prompt }),
      });

      const data = await response.json();
      const videoScript = data.choices[0].message.content.trim();

      Alert.alert('Generated Video Script', videoScript);
    } catch (error) {
      console.error('Error generating video script:', error);
      Alert.alert(
        'Error',
        'Failed to generate video script. Please try again.',
      );
    }
  };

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

      <TouchableOpacity
        onPress={VideoGenerate}
        className="m-4 bg-blue-600 rounded-lg p-4 items-center"
      >
        <Text className="text-white text-lg font-semibold">
          Generate Video from Result
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default ResultScreen;
