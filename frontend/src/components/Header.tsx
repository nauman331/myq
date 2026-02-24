import React from 'react';
import { TouchableOpacity, View, Image, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import profileImg from '../assets/profile.jpeg';
import logo from '../assets/logo.png';

interface HeaderProps {
  title?: string;
}

const Header: React.FC<HeaderProps> = ({ title = 'MyQ Sports' }) => {
  const navigation = useNavigation();

  return (
    <View className="w-full flex-row items-center justify-between px-6 py-4 bg-transparent border-b border-[#E2E8F0]">
      {/* Left Side: Logo & Title */}
      <View className="flex-row items-center flex-1">
        <View className="bg-white p-1.5 rounded-[14px] shadow-sm border border-[#F1F5F9] mr-3">
          <Image
            source={logo}
            className="h-7 w-7 rounded-lg"
            style={{ resizeMode: 'contain' }}
          />
        </View>
        <Text className="text-xl font-black text-[#0F172A] tracking-tight">
          {title}
        </Text>
      </View>

      {/* Right Side: Profile & Status Indicator */}
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => navigation.navigate('Profile' as never)}
        className="relative ml-4"
      >
        <View className="bg-white p-0.5 rounded-full shadow-sm border border-[#E2E8F0]">
          <Image
            source={profileImg}
            className="h-10 w-10 rounded-full"
            style={{ resizeMode: 'cover' }}
          />
        </View>

        {/* Active AI Status / Notification Dot */}
        <View className="absolute top-0 right-0 h-3.5 w-3.5 bg-[#0066FF] rounded-full border-2 border-[#F4F7FB]" />
      </TouchableOpacity>
    </View>
  );
};

export default Header;
