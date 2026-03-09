import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import Header from '../../components/Header';
import { MoveLeft } from 'lucide-react-native';

type ResultScreenRouteProp = RouteProp<
  {
    Result: { result: string };
  },
  'Result'
>;

const ResultScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute<ResultScreenRouteProp>();
  const [loading, setLoading] = useState<boolean>(false);
  const { result } = route.params;
  return (
    <SafeAreaView className="flex-1 bg-white">
      <Header />

      {/* Header Bar */}
      <View className="flex-row items-center p-4 border-b border-gray-200">
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          className="p-2 mr-2 bg-gray-100 rounded-full"
        >
          <MoveLeft size={24} color="#000" />
        </TouchableOpacity>
        <Text className="text-xl font-bold text-gray-900">Analysis Result</Text>
      </View>
      {/* generate heygen video button */}
      <TouchableOpacity
        onPress={() =>
          Alert.alert('Heygen Video Generation', 'This feature is coming soon!')
        }
        className="ml-auto px-4 py-2 bg-blue-600 rounded-full"
      >
        <Text className="text-white font-semibold">Generate Heygen Video</Text>
      </TouchableOpacity>
      {/* Result Display */}
      <View className="flex-1 p-4">
        <Text className="text-lg text-gray-800">{result}</Text>
      </View>
    </SafeAreaView>
  );
};

export default ResultScreen;
