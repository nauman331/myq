import React from 'react';
import {
  View,
  Image,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  ScrollView,
  ImageBackground,
} from 'react-native';
import golfImage from '../../assets/golf-close-shot.jpg';
import footballImage from '../../assets/football-close-shot.jpg';
import basketballImage from '../../assets/basketball-close-shot.jpg';
import { ArrowBigRight, Lock } from 'lucide-react-native';
import Header from '../../components/Header';

const Home: React.FC = ({ navigation }: any) => {
  return (
    <SafeAreaView className="flex-1 bg-[#F4F7FB]">
      <StatusBar barStyle="dark-content" backgroundColor="#F4F7FB" />
      <Header />

      <ScrollView
        className="flex-1 px-6 pt-2"
        showsVerticalScrollIndicator={false}
      >
        {/* Logo & Welcome Section */}
        <View className="items-center mb-8">
          <Text className="text-sm text-[#64748B] font-bold uppercase tracking-wide mt-8 mb-4">
            Welcome Back,
          </Text>
          <Text className="text-3xl font-black text-[#0F172A] tracking-tight text-center">
            Select Your <Text className="text-[#0066FF]">Sport.</Text>
          </Text>
        </View>

        {/* Primary Active Card: Golf (Immersive Layout) */}
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => navigation.navigate('StripePayment')}
          className="w-full h-64 rounded-[32px] overflow-hidden shadow-xl shadow-blue-500/10 mb-8 border border-white/50"
        >
          <ImageBackground
            source={golfImage}
            className="w-full h-full justify-end"
            resizeMode="cover"
          >
            {/* Dark gradient/overlay for text readability */}
            <View className="absolute inset-0 bg-black/40" />

            <View className="p-6 flex-row justify-between items-end">
              <View>
                {/* System Ready Badge */}
                <View className="bg-[#0066FF] px-3 py-1.5 rounded-full mb-3 self-start flex-row items-center">
                  <View className="w-2 h-2 rounded-full bg-white mr-2" />
                  <Text className="text-white text-[10px] font-black uppercase tracking-widest">
                    AI Engine Ready
                  </Text>
                </View>
                <Text className="text-white text-4xl font-black tracking-tight">
                  Golf
                </Text>
              </View>

              {/* Action Button */}
              <View className="w-14 h-14 bg-white/20 rounded-full items-center justify-center border border-white/30">
                <ArrowBigRight color="#fff" size={28} />
              </View>
            </View>
          </ImageBackground>
        </TouchableOpacity>

        {/* Inactive Cards Grid (Immersive Layout) */}
        <View className="flex-row justify-between w-full">
          {/* Football Card */}
          <View className="w-[48%] h-52 rounded-[24px] overflow-hidden shadow-sm border border-slate-200">
            <ImageBackground
              source={footballImage}
              className="w-full h-full justify-end"
              resizeMode="cover"
            >
              {/* Darker overlay to indicate it's inactive */}
              <View className="absolute inset-0 bg-[#0F172A]/70" />

              {/* Lock Icon */}
              <View className="absolute top-4 right-4 bg-white/10 p-2 rounded-full border border-white/10">
                <Lock color="#fff" size={14} opacity={0.7} />
              </View>

              <View className="p-5">
                <Text className="text-white/60 text-[10px] font-black uppercase tracking-widest mb-1">
                  In Dev
                </Text>
                <Text className="text-white text-xl font-bold tracking-wide">
                  Football
                </Text>
              </View>
            </ImageBackground>
          </View>

          {/* Basketball Card */}
          <View className="w-[48%] h-52 rounded-[24px] overflow-hidden shadow-sm border border-slate-200">
            <ImageBackground
              source={basketballImage}
              className="w-full h-full justify-end"
              resizeMode="cover"
            >
              {/* Darker overlay to indicate it's inactive */}
              <View className="absolute inset-0 bg-[#0F172A]/70" />

              {/* Lock Icon */}
              <View className="absolute top-4 right-4 bg-white/10 p-2 rounded-full border border-white/10">
                <Lock color="#fff" size={14} opacity={0.7} />
              </View>

              <View className="p-5">
                <Text className="text-white/60 text-[10px] font-black uppercase tracking-widest mb-1">
                  In Dev
                </Text>
                <Text className="text-white text-xl font-bold tracking-wide">
                  Basketball
                </Text>
              </View>
            </ImageBackground>
          </View>
        </View>

        {/* Restored Footer Section */}
        <View className="mt-12 mb-10 items-center">
          <View className="h-1 w-12 bg-[#E2E8F0] rounded-full mb-6" />
          <Text className="text-[#64748B] font-bold text-lg tracking-wide">
            More Sports Coming Soon
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Home;
