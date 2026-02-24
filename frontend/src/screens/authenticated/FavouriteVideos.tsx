import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Image,
} from 'react-native';
import { ChevronLeft, Heart, PlayCircle } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';

// Using placeholders, replace with actual imported assets if needed
const mockSavedVideos = [
  {
    id: '1',
    title: 'Perfect Drive Form',
    date: 'Oct 14, 2023',
    category: 'My Swings',
  },
  {
    id: '2',
    title: 'Tiger Stinger Breakdown',
    date: 'Sep 02, 2023',
    category: 'Pro Analysis',
  },
  {
    id: '3',
    title: 'Putting Grip Fix',
    date: 'Aug 19, 2023',
    category: 'Saved Drills',
  },
  {
    id: '4',
    title: 'Iron Approach #7',
    date: 'Jul 11, 2023',
    category: 'My Swings',
  },
];

const FavouriteVideos = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView className="flex-1 bg-[#F4F7FB]">
      <StatusBar barStyle="dark-content" backgroundColor="#F4F7FB" />

      {/* Header */}
      <View className="flex-row items-center justify-between px-6 py-4">
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => navigation.goBack()}
          className="bg-white p-2.5 rounded-full shadow-sm border border-[#E2E8F0]"
        >
          <ChevronLeft size={20} color="#0F172A" />
        </TouchableOpacity>
        <Text className="text-sm font-black text-[#0F172A] tracking-[2px] uppercase">
          Saved Media
        </Text>
        <View className="w-10" />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        className="px-6 pt-4 pb-12"
      >
        <View className="mb-6 flex-row items-end justify-between">
          <View>
            <Text className="text-3xl font-black text-[#0F172A] tracking-tight">
              Bookmarked <Text className="text-[#0066FF]">Data.</Text>
            </Text>
            <Text className="text-sm text-[#64748B] mt-1 tracking-wide">
              Your archived swings and reference material.
            </Text>
          </View>
          <View className="bg-[#EF4444]/10 p-3 rounded-2xl">
            <Heart size={24} color="#EF4444" fill="#EF4444" />
          </View>
        </View>

        {/* Grid Layout for Videos */}
        <View className="flex-row flex-wrap justify-between w-full">
          {mockSavedVideos.map(video => (
            <TouchableOpacity
              key={video.id}
              activeOpacity={0.9}
              className="w-[48%] mb-4 bg-white rounded-[20px] shadow-sm border border-[#F1F5F9] overflow-hidden"
            >
              {/* Video Thumbnail Area */}
              <View className="h-32 w-full bg-[#0F172A] relative items-center justify-center">
                {/* Simulated background pattern/image */}
                <View className="absolute inset-0 bg-[#0066FF]/10" />

                {/* Heart Icon Top Right */}
                <View className="absolute top-2 right-2 bg-black/30 p-1.5 rounded-full backdrop-blur-md">
                  <Heart size={14} color="#EF4444" fill="#EF4444" />
                </View>

                <PlayCircle size={32} color="white" opacity={0.8} />
              </View>

              {/* Text Info Area */}
              <View className="p-3">
                <Text className="text-[#0066FF] text-[9px] font-black uppercase tracking-widest mb-1">
                  {video.category}
                </Text>
                <Text
                  className="text-[#0F172A] font-bold text-sm mb-1"
                  numberOfLines={1}
                >
                  {video.title}
                </Text>
                <Text className="text-[#94A3B8] text-[10px] font-medium tracking-wide">
                  Archived {video.date}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default FavouriteVideos;
