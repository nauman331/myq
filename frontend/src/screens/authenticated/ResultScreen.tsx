import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import Header from '../../components/Header';
import { MoveLeft } from 'lucide-react-native';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../../store/store';
import { setDynamicText } from '../../store/slices/heygenSlice';
import HeygenSpeak from '../../components/HeygenSpeak';

type ResultScreenRouteProp = RouteProp<
  {
    Result: { result: string };
  },
  'Result'
>;

const ResultScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute<ResultScreenRouteProp>();
  const { result } = route.params;

  const dispatch = useDispatch<AppDispatch>();
  const isConnected = useSelector(
    (state: RootState) => state.heygen.isConnected,
  );

  /**
   * We only inject text.
   * HeygenSpeak owns session lifecycle + speaking.
   */
  useEffect(() => {
    if (result) {
      dispatch(setDynamicText(result));
    }
  }, [dispatch, result]);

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

      {/* Avatar Section */}
      <HeygenSpeak
        text={result}
        speakOnMount={true}
        showVoiceCapture={false}
        selectedCoach={useSelector(
          (state: RootState) => state.auth.userdata?.selectedCoach,
        )}
      />
    </SafeAreaView>
  );
};

export default ResultScreen;
