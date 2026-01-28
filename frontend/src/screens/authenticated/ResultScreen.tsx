import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { MoveLeft } from 'lucide-react-native';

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

      <ScrollView className="flex-1 p-5">
        <View className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
          <Text className="text-gray-800 text-lg leading-relaxed">
            {result}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ResultScreen;
