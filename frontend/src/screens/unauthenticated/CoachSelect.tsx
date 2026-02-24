import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import { ChevronLeft, Check, Sparkles } from 'lucide-react-native';

// Ensure these paths are 100% correct relative to this file
import femaleCoachPreview from '../../assets/female-coach.png';
import maleCoachPreview from '../../assets/male-coach.png';

// Pre-define the sources to avoid logic errors during render
const COACH_IMAGES = {
  male: maleCoachPreview,
  female: femaleCoachPreview,
};

const CoachSelect: React.FC<{ navigation: any; route: any }> = ({
  navigation,
  route,
}) => {
  const { formData } = route.params;
  const [selectedCoach, setSelectedCoach] = useState<'male' | 'female'>('male');

  const handleNext = () => {
    navigation.navigate('SignUpComplete', {
      formData: { ...formData, selectedCoach },
    });
  };

  return (
    <View className="flex-1 bg-black">
      <StatusBar barStyle="light-content" />

      {/* Use the mapped object for the source */}
      <ImageBackground
        source={COACH_IMAGES[selectedCoach]}
        className="flex-1"
        resizeMode="cover"
        key={selectedCoach} // Adding a key helps React Native handle the transition better
      >
        {/* Cinematic Overlays */}
        <View className="absolute inset-0 bg-black/40" />
        <View className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

        <SafeAreaView className="flex-1 justify-between px-8 py-6">
          {/* Header HUD */}
          <View className="flex-row items-center justify-between">
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              activeOpacity={0.7}
              className="bg-black/20 p-3 rounded-full border border-white/20"
            >
              <ChevronLeft size={20} color="white" />
            </TouchableOpacity>
            <View className="items-end">
              <Text className="text-[#0066FF] text-[10px] font-black uppercase tracking-[3px]">
                Phase 03 / 03
              </Text>
              <Text className="text-white/60 text-[9px] font-bold uppercase tracking-widest">
                Neural Persona
              </Text>
            </View>
          </View>

          {/* Bottom Selection Console */}
          <View className="mb-6">
            <View className="flex-row items-center mb-4">
              <Sparkles size={16} color="#0066FF" />
              <Text className="text-[#0066FF] text-[10px] font-black uppercase tracking-[4px] ml-2">
                Coaching Engine
              </Text>
            </View>

            <Text className="text-white text-5xl font-black tracking-tighter mb-2">
              Select Your <Text className="text-[#0066FF]">Coach.</Text>
            </Text>
            <Text className="text-gray-300 text-sm mb-10 leading-6 tracking-wide">
              Choose the neural voice profile and coaching style that best
              aligns with your athletic journey.
            </Text>

            {/* Premium Segmented Switch */}
            <View className="flex-row bg-white/10 p-1.5 rounded-[30px] border border-white/10 mb-8">
              {(['male', 'female'] as const).map(opt => {
                const isSelected = selectedCoach === opt;
                return (
                  <TouchableOpacity
                    key={opt}
                    onPress={() => setSelectedCoach(opt)}
                    activeOpacity={0.9}
                    className={`flex-1 py-5 rounded-[24px] items-center flex-row justify-center ${
                      isSelected ? 'bg-white shadow-xl' : 'bg-transparent'
                    }`}
                  >
                    <Text
                      className={`font-black uppercase tracking-[2px] text-[10px] ${
                        isSelected ? 'text-[#0F172A]' : 'text-white/70'
                      }`}
                    >
                      {opt}
                    </Text>
                    {isSelected && (
                      <View className="ml-2 bg-[#0066FF] rounded-full p-0.5">
                        <Check size={10} color="white" strokeWidth={4} />
                      </View>
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Action Button */}
            <TouchableOpacity
              onPress={handleNext}
              activeOpacity={0.9}
              className="bg-[#0066FF] py-6 rounded-[28px] items-center shadow-2xl shadow-blue-500/60 border border-blue-400/30"
            >
              <Text className="text-white font-black text-lg uppercase tracking-widest">
                Confirm Calibration
              </Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </ImageBackground>
    </View>
  );
};

export default CoachSelect;
