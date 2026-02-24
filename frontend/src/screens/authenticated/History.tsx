import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { ChevronLeft, Play, BarChart2, Calendar } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';

const mockHistory = [
  {
    id: '1',
    date: 'Today, 09:41 AM',
    club: 'Driver',
    score: 92,
    flaw: 'Optimal Path',
  },
  {
    id: '2',
    date: 'Yesterday, 14:20 PM',
    club: '7 Iron',
    score: 74,
    flaw: 'Slight Slice Detected',
  },
  {
    id: '3',
    date: 'Oct 12, 08:15 AM',
    club: 'Pitching Wedge',
    score: 88,
    flaw: 'Good Posture',
  },
];

const History = () => {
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
          Neural Log
        </Text>
        <View className="w-10" />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} className="px-6 pt-4">
        <View className="mb-6 flex-row items-end justify-between">
          <View>
            <Text className="text-2xl font-black text-[#0F172A] tracking-tight">
              Analysis <Text className="text-[#0066FF]">History.</Text>
            </Text>
            <Text className="text-sm text-[#64748B] mt-1 tracking-wide">
              Review your past telemetry logs.
            </Text>
          </View>
          <View className="bg-[#0066FF]/10 p-3 rounded-2xl">
            <BarChart2 size={24} color="#0066FF" />
          </View>
        </View>

        {/* History List */}
        {mockHistory.map((item, index) => (
          <TouchableOpacity
            key={item.id}
            activeOpacity={0.9}
            className="bg-white rounded-[24px] p-5 mb-4 shadow-sm border border-[#F1F5F9] flex-row items-center"
          >
            {/* Play Button Thumbnail Stand-in */}
            <View className="h-16 w-16 bg-[#F4F7FB] rounded-2xl items-center justify-center mr-4 border border-[#E2E8F0]">
              <Play size={20} color="#0066FF" className="ml-1" />
            </View>

            {/* Data */}
            <View className="flex-1">
              <View className="flex-row items-center mb-1">
                <Calendar size={10} color="#94A3B8" />
                <Text className="text-[#94A3B8] text-[10px] font-black uppercase tracking-widest ml-1">
                  {item.date}
                </Text>
              </View>
              <Text className="text-[#0F172A] font-bold text-lg">
                {item.club}
              </Text>
              <Text className="text-[#64748B] text-xs font-medium mt-0.5">
                {item.flaw}
              </Text>
            </View>

            {/* Score Badge */}
            <View
              className={`items-center justify-center h-12 w-12 rounded-full border-2 ${item.score >= 90 ? 'border-[#10B981] bg-[#10B981]/10' : 'border-[#F59E0B] bg-[#F59E0B]/10'}`}
            >
              <Text
                className={`font-black text-sm ${item.score >= 90 ? 'text-[#10B981]' : 'text-[#F59E0B]'}`}
              >
                {item.score}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

export default History;
