import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import { ArrowLeft, Check } from 'lucide-react-native';

const maleCoachPreview =
  'https://files2.heygen.ai/avatar/v3/ff50f874d821400cbaefde9ff92b6a73_55850/preview_talk_1.webp';

const femaleCoachPreview =
  'https://files2.heygen.ai/avatar/v3/2c3af0a2db924781a1dad7500778e218_55890/preview_talk_1.webp';

const CoachSelect: React.FC<{ navigation: any; route: any }> = ({
  navigation,
  route,
}) => {
  const { formData } = route.params;

  const [activeCoach, setActiveCoach] = useState<'male' | 'female'>('male');
  const [selectedCoach, setSelectedCoach] = useState<'male' | 'female' | null>(
    'male',
  );

  const currentImage =
    activeCoach === 'male' ? maleCoachPreview : femaleCoachPreview;

  const handleNext = () => {
    if (!selectedCoach) return;

    navigation.navigate('SignUpComplete', {
      formData: {
        ...formData,
        selectedCoach,
      },
    });
  };

  const isContinueDisabled = !selectedCoach;

  return (
    <SafeAreaView className="flex-1 bg-black">
      <StatusBar barStyle="light-content" />

      <ImageBackground
        source={{ uri: currentImage }}
        className="flex-1 justify-between"
        resizeMode="cover"
      >
        {/* Dark Overlay */}
        <View className="absolute inset-0 bg-black/40" />

        {/* Header */}
        <View className="px-6 pt-6 flex-row items-center justify-between">
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            className="flex-row items-center"
          >
            <ArrowLeft size={22} color="white" />
            <Text className="ml-2 text-white font-semibold">Back</Text>
          </TouchableOpacity>

          <Text className="text-white font-medium">Step 3 of 4</Text>
        </View>

        {/* Bottom Section */}
        <View className="px-6 pb-10">
          <Text className="text-white text-3xl font-bold mb-3">
            Choose Your Coach
          </Text>

          <Text className="text-gray-200 text-base mb-6">
            Select the coaching style that suits your journey.
          </Text>

          {/* Toggle */}
          <View className="flex-row mb-6">
            <TouchableOpacity
              onPress={() => {
                setActiveCoach('male');
                setSelectedCoach('male');
              }}
              className={`flex-1 py-3 rounded-l-xl items-center ${
                activeCoach === 'male' ? 'bg-white' : 'bg-white/20'
              }`}
            >
              <Text
                className={`font-semibold ${
                  activeCoach === 'male' ? 'text-black' : 'text-white'
                }`}
              >
                Male Coach
              </Text>
              {selectedCoach === 'male' && (
                <Check
                  size={18}
                  color={activeCoach === 'male' ? 'black' : 'white'}
                  className="ml-2"
                />
              )}
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {
                setActiveCoach('female');
                setSelectedCoach('female');
              }}
              className={`flex-1 py-3 rounded-r-xl items-center ${
                activeCoach === 'female' ? 'bg-white' : 'bg-white/20'
              }`}
            >
              <Text
                className={`font-semibold ${
                  activeCoach === 'female' ? 'text-black' : 'text-white'
                }`}
              >
                Female Coach
              </Text>
              {selectedCoach === 'female' && (
                <Check
                  size={18}
                  color={activeCoach === 'female' ? 'black' : 'white'}
                  className="ml-2"
                />
              )}
            </TouchableOpacity>
          </View>

          {/* Continue Button */}
          <TouchableOpacity
            disabled={isContinueDisabled}
            activeOpacity={isContinueDisabled ? 1 : 0.8}
            onPress={handleNext}
            className={`py-4 rounded-xl items-center ${
              isContinueDisabled ? 'bg-blue-400 opacity-50' : 'bg-blue-600'
            }`}
          >
            <Text className="text-white font-semibold text-lg">Continue</Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
};

export default CoachSelect;
