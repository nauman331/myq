import React, { useEffect } from 'react';
import { View, Text, StatusBar } from 'react-native';

const SplashScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('InitialScreen');
    }, 3000); // Show splash for 3 seconds

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View className="flex-1 bg-[#1e3a8a] items-center justify-center px-8">
      <StatusBar barStyle="light-content" backgroundColor="#1e3a8a" />

      <View className="items-center">
        <Text className="text-7xl font-bold text-white mb-2">MyQ</Text>
        <Text className="text-white text-lg font-semibold tracking-wider">
          SPORTS ACADEMY
        </Text>
        <View className="w-16 h-0.5 bg-white mt-2 mb-8" />
        <Text className="text-white/80 text-base text-center leading-6">
          AI Coaching for Every Sport
        </Text>
      </View>
    </View>
  );
};

export default SplashScreen;
