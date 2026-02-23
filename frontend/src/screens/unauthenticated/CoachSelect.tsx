import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StatusBar,
  ScrollView,
} from 'react-native';
import { ArrowLeft } from 'lucide-react-native';

const maleCoachPreview =
  'https://files2.heygen.ai/avatar/v3/ff50f874d821400cbaefde9ff92b6a73_55850/preview_talk_1.webp';
const femaleCoachPreview =
  'https://files2.heygen.ai/avatar/v3/2c3af0a2db924781a1dad7500778e218_55890/preview_talk_1.webp';

const CoachSelect: React.FC<{ navigation: any; route: any }> = ({
  navigation,
  route,
}) => {
  const { formData } = route.params;
  const [selectedCoach, setSelectedCoach] = useState<'male' | 'female' | null>(
    null,
  );

  const handleNext = () => {
    if (!selectedCoach) return;
    navigation.navigate('SignUpComplete', {
      formData: {
        ...formData,
        selectedCoach,
      },
    });
  };

  return (
    <View className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" />
      <View className="flex-row items-center justify-between px-5 pt-14 pb-4">
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          className="flex-row items-center"
        >
          <ArrowLeft color="#1E40AF" size={24} />
          <Text className="text-accent-blue font-semibold text-base ml-2">
            Back
          </Text>
        </TouchableOpacity>
        <Text className="text-gray-700 font-semibold">Step 3 of 4</Text>
      </View>
      <View className="mx-5 mb-6">
        <View className="h-1 bg-gray-200 rounded-full">
          <View
            className="h-1 bg-accent-blue rounded-full"
            style={{ width: '75%' }}
          />
        </View>
      </View>
      <ScrollView className="flex-1 px-5">
        <Text className="text-3xl font-bold text-gray-900 mb-6 text-center">
          Select Your Coach
        </Text>
        <View className="flex-row items-center justify-center mb-8">
          <TouchableOpacity
            className={`items-center mr-4 ${selectedCoach === 'male' ? 'border-2 border-accent-blue rounded-full' : ''}`}
            onPress={() => setSelectedCoach('male')}
          >
            <Image
              source={{ uri: maleCoachPreview }}
              className="w-24 h-24 rounded-full"
              style={{ resizeMode: 'cover' }}
            />
            <Text className="text-accent-blue font-semibold text-lg mt-2">
              Male Coach
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            className={`items-center ${selectedCoach === 'female' ? 'border-2 border-accent-blue rounded-full' : ''}`}
            onPress={() => setSelectedCoach('female')}
          >
            <Image
              source={{ uri: femaleCoachPreview }}
              className="w-24 h-24 rounded-full"
              style={{ resizeMode: 'cover' }}
            />
            <Text className="text-accent-blue font-semibold text-lg mt-2">
              Female Coach
            </Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          onPress={handleNext}
          disabled={!selectedCoach}
          className={`bg-accent-blue rounded-xl h-12 items-center justify-center mb-8 ${!selectedCoach ? 'opacity-50' : ''}`}
        >
          <Text className="text-white font-semibold text-base">Next</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default CoachSelect;
