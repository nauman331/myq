import React from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, Image } from 'react-native';
import Header from '../../components/Header';
import { useNavigation } from '@react-navigation/native';

const golfBg = require('../../assets/golf-close-shot.jpg');

// Heygen avatar preview URLs
const maleCoachPreview = 'https://files2.heygen.ai/avatar/v3/ff50f874d821400cbaefde9ff92b6a73_55850/preview_talk_1.webp';
const femaleCoachPreview = 'https://files2.heygen.ai/avatar/v3/2c3af0a2db924781a1dad7500778e218_55890/preview_talk_1.webp';

const SelectCoachScreen: React.FC = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView className="flex-1 bg-white">
      <Header />
      <View className="items-center mt-4">
        <Image
          source={golfBg}
          className="w-full h-40 rounded-lg mb-4"
          style={{ resizeMode: 'cover' }}
        />
        <Text className="text-2xl font-bold mb-2">Meet Your Coach</Text>
        <View className="flex-row items-center justify-center mb-4">
          <TouchableOpacity
            className="items-center mr-4"
            onPress={() =>navigation.navigate("SelectCoach" as never)}
          >
            <Image
              source={{ uri: maleCoachPreview }}
              className="w-24 h-24 rounded-full border-2 border-accent-blue"
              style={{ resizeMode: 'cover' }}
            />
            <Text className="text-accent-blue font-semibold text-lg mt-2">Select Male Coach</Text>
          </TouchableOpacity>
          <TouchableOpacity
            className="items-center"
            onPress={() =>navigation.navigate("SelectCoach" as never)}
          >
            <Image
              source={{ uri: femaleCoachPreview }}
              className="w-24 h-24 rounded-full border-2 border-accent-blue"
              style={{ resizeMode: 'cover' }}
            />
            <Text className="text-accent-blue font-semibold text-lg mt-2">Select Female Coach</Text>
          </TouchableOpacity>
        </View>
        <View className="w-full px-6">
          <Text className="text-base text-gray-700 text-center mb-2">
            Welcome to MyQ Golf Academy.
          </Text>
          <Text className="text-base text-gray-700 text-center">
            Whether you're just starting or have been playing for years, we'll coach you at your level. Your experience and handicap help us tailor how we coach you.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default SelectCoachScreen;