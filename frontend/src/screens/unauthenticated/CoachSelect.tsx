import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import { ChevronLeft, Check } from 'lucide-react-native';
import femaleCoachPreview from '../../assets/female-coach.png';
import maleCoachPreview from '../../assets/male-coach.png';

const CoachSelect: React.FC<{ navigation: any; route: any }> = ({
  navigation,
  route,
}) => {
  const { formData } = route.params;
  const [selectedCoach, setSelectedCoach] = useState<'male' | 'female'>('male');

  return (
    <View className="flex-1 bg-black">
      <StatusBar barStyle="light-content" />
      <ImageBackground
        source={
          selectedCoach === 'male' ? maleCoachPreview : femaleCoachPreview
        }
        className="flex-1"
        resizeMode="cover"
      >
        <View className="absolute inset-0 bg-black/50" />
        <SafeAreaView className="flex-1 justify-between px-8 py-6">
          <View className="flex-row items-center justify-between">
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              className="bg-white/10 p-2.5 rounded-full border border-white/20"
            >
              <ChevronLeft size={20} color="white" />
            </TouchableOpacity>
            <Text className="text-white/60 text-[10px] font-black uppercase tracking-widest">
              Step 03 / 03
            </Text>
          </View>

          <View className="mb-6">
            <Text className="text-white text-4xl font-black tracking-tight mb-2">
              Choose Your <Text className="text-[#0066FF]">Coach.</Text>
            </Text>
            <Text className="text-gray-300 text-sm mb-8">
              Select the neural voice and coaching style.
            </Text>

            <View className="flex-row bg-white/10 p-1.5 rounded-[28px] border border-white/10 mb-8">
              {['male', 'female'].map(opt => (
                <TouchableOpacity
                  key={opt}
                  onPress={() => setSelectedCoach(opt as any)}
                  className={`flex-1 py-4 rounded-[22px] items-center flex-row justify-center ${selectedCoach === opt ? 'bg-white' : 'bg-transparent'}`}
                >
                  <Text
                    className={`font-black uppercase tracking-widest text-[10px] ${selectedCoach === opt ? 'text-[#0F172A]' : 'text-white'}`}
                  >
                    {opt} coach
                  </Text>
                  {selectedCoach === opt && (
                    <View className="ml-2 bg-[#0066FF] rounded-full p-0.5">
                      <Check size={10} color="white" strokeWidth={4} />
                    </View>
                  )}
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity
              onPress={() =>
                navigation.navigate('SignUpComplete', {
                  formData: { ...formData, selectedCoach },
                })
              }
              className="bg-[#0066FF] py-5 rounded-[24px] items-center shadow-xl shadow-blue-500/40"
            >
              <Text className="text-white font-black text-lg">
                Confirm Selection
              </Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </ImageBackground>
    </View>
  );
};

export default CoachSelect;
