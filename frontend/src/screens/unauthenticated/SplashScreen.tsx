import React, { useEffect } from 'react';
import {
  View,
  Text,
  StatusBar,
  SafeAreaView,
  ActivityIndicator,
  Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');

const SplashScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('InitialScreen');
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View className="flex-1 bg-[#0F172A]">
      <StatusBar barStyle="light-content" />

      {/* Dynamic Background Elements (Neural Glows) */}
      <View
        className="absolute top-[-50] left-[-50] w-[300px] h-[300px] bg-[#0066FF] rounded-full"
        style={{ opacity: 0.07, transform: [{ scale: 1.5 }] }}
      />
      <View
        className="absolute bottom-[-100] right-[-100] w-[400px] h-[400px] bg-[#0066FF] rounded-full"
        style={{ opacity: 0.05 }}
      />

      <SafeAreaView className="flex-1 items-center justify-between py-20">
        <View /> {/* Spacer for vertical balance */}
        {/* Center Logo Console */}
        <View className="items-center">
          <View
            className="bg-white/5 p-10 rounded-[50px] border border-white/10 shadow-2xl relative"
            style={{
              width: width * 0.6,
              height: width * 0.6,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            {/* The Inner "Core" Glow */}
            <View className="absolute inset-0 bg-[#0066FF]/5 rounded-[50px] blur-xl" />

            <Text className="text-7xl font-black text-white tracking-tighter">
              MyQ<Text className="text-[#0066FF]">.</Text>
            </Text>

            {/* Pulsing Status Dot */}
            <View className="absolute bottom-8 right-8 w-3 h-3 bg-[#0066FF] rounded-full border-2 border-[#0F172A] shadow-[0_0_10px_rgba(0,102,255,0.8)]" />
          </View>

          {/* Typography HUD */}
          <View className="mt-12 items-center">
            <Text className="text-[#0066FF] text-[10px] font-black uppercase tracking-[8px] mb-3">
              Neural Engine
            </Text>
            <View className="h-[1px] w-8 bg-white/20 mb-4" />
            <Text className="text-white/80 text-lg font-light tracking-[4px] uppercase">
              Sports Academy
            </Text>
          </View>
        </View>
        {/* Bottom System Status */}
        <View className="items-center">
          <View className="flex-row items-center mb-4">
            <ActivityIndicator size="small" color="#0066FF" />
            <Text className="text-white/40 text-[9px] font-black uppercase tracking-[3px] ml-3">
              Initializing Biometrics
            </Text>
          </View>

          <View className="flex-row gap-1">
            <View className="w-1 h-1 rounded-full bg-[#0066FF]" />
            <View className="w-1 h-1 rounded-full bg-white/20" />
            <View className="w-1 h-1 rounded-full bg-white/20" />
          </View>

          <Text className="text-white/20 text-[8px] font-medium mt-6 tracking-widest uppercase">
            Powered by MyQ AI v2.6.4
          </Text>
        </View>
      </SafeAreaView>
    </View>
  );
};

export default SplashScreen;
