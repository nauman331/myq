import {
  View,
  Text,
  Image,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Dimensions,
} from 'react-native';
import React from 'react';
import logo from '../../assets/logo-remove.png';
import GoogleIcon from '../../assets/google-icon.png';
import AppleIcon from '../../assets/ios-icon.png';

const InitialScreen: React.FC = ({ navigation }: any) => {
  return (
    <SafeAreaView className="flex-1 bg-[#F4F7FB]">
      <StatusBar barStyle="dark-content" />

      {/* Decorative Neural Glows */}
      <View className="absolute -top-20 -left-20 w-64 h-64 bg-[#0066FF]/5 rounded-full blur-3xl" />
      <View className="absolute top-1/2 -right-20 w-80 h-80 bg-[#0066FF]/10 rounded-full blur-3xl" />

      <View className="flex-1 px-8 justify-between py-10">
        {/* Top Section: Immersive Branding */}
        <View className="items-center mt-10">
          <Image
            source={logo}
            className="h-20 w-44"
            style={{ resizeMode: 'contain' }}
          />

          <View className="mt-10 items-center">
            <Text className="text-[10px] font-black text-[#0066FF] uppercase tracking-[4px] mb-2">
              Next-Gen Performance
            </Text>
            <Text className="text-4xl font-black text-[#0F172A] tracking-tighter text-center leading-none">
              Elevate Your{'\n'}
              <Text className="text-[#0066FF]">Game Mechanics.</Text>
            </Text>
          </View>
        </View>

        {/* Bottom Section: Integrated Controls */}
        <View className="w-full">
          {/* Main Actions */}
          <View className="bg-white/60 p-2 rounded-[32px] border border-white shadow-sm mb-10">
            <TouchableOpacity
              activeOpacity={0.9}
              onPress={() => navigation.navigate('SignIn')}
              className="bg-[#0066FF] w-full py-5 rounded-[24px] items-center shadow-lg shadow-blue-500/40"
            >
              <Text className="text-white text-lg font-black tracking-wide">
                Enter Engine
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => navigation.navigate('SignUp')}
              className="w-full py-5 items-center"
            >
              <Text className="text-[#64748B] text-sm font-bold">
                New Athlete?{' '}
                <Text className="text-[#0066FF]">Initialize Profile</Text>
              </Text>
            </TouchableOpacity>
          </View>

          {/* Social Identity Providers */}
          <View className="space-y-4">
            <View className="flex-row items-center mb-6">
              <View className="flex-1 h-[1px] bg-[#E2E8F0]" />
              <Text className="text-[#94A3B8] text-[9px] font-black uppercase tracking-[3px] px-4">
                Identity Sync
              </Text>
              <View className="flex-1 h-[1px] bg-[#E2E8F0]" />
            </View>

            <View className="flex-row justify-between">
              <TouchableOpacity
                activeOpacity={0.8}
                className="w-[48%] bg-white py-4 rounded-2xl flex-row items-center justify-center border border-[#E2E8F0] shadow-sm shadow-slate-200/50"
              >
                <Image source={AppleIcon} className="w-5 h-5 mr-2" />
                <Text className="text-[#0F172A] text-xs font-black">Apple</Text>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.8}
                className="w-[48%] bg-white py-4 rounded-2xl flex-row items-center justify-center border border-[#E2E8F0] shadow-sm shadow-slate-200/50"
              >
                <Image source={GoogleIcon} className="w-5 h-5 mr-2" />
                <Text className="text-[#0F172A] text-xs font-black">
                  Google
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Legal / Version Info */}
          <Text className="text-center text-[#94A3B8] text-[9px] font-medium mt-10 tracking-widest uppercase">
            MyQ AI Neural Engine • v2.6.0
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default InitialScreen;
