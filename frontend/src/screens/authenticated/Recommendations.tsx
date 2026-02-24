import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
  ImageBackground,
} from 'react-native';
import {
  ChevronLeft,
  Play,
  BrainCircuit,
  Zap,
  Clock,
  ShieldAlert,
} from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';

const mockRecommendations = [
  {
    id: '1',
    title: 'Hip Rotation Optimizer',
    type: 'Mechanics',
    duration: '5 mins',
    match: '98%',
    urgency: 'High',
  },
  {
    id: '2',
    title: 'Wrist Hinge Calibration',
    type: 'Drill',
    duration: '12 mins',
    match: '85%',
    urgency: 'Medium',
  },
  {
    id: '3',
    title: 'Follow-Through Flow',
    type: 'Mental',
    duration: '8 mins',
    match: '72%',
    urgency: 'Low',
  },
];

const Recommendations = () => {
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
          Neural Coach
        </Text>
        <View className="w-10" />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        className="px-6 pt-4 pb-10"
      >
        <View className="mb-8">
          <Text className="text-3xl font-black text-[#0F172A] tracking-tight mb-2">
            AI <Text className="text-[#0066FF]">Prescriptions.</Text>
          </Text>
          <Text className="text-sm text-[#64748B] tracking-wide">
            Drills formulated dynamically based on your latest swing flaws.
          </Text>
        </View>

        {/* Actionable Drills List */}
        {mockRecommendations.map(item => (
          <TouchableOpacity
            key={item.id}
            activeOpacity={0.9}
            className="bg-white rounded-[24px] p-4 mb-5 shadow-[0_4px_20px_rgba(15,23,42,0.03)] border border-[#F1F5F9] relative overflow-hidden"
          >
            {/* Top Row: Badges */}
            <View className="flex-row items-center justify-between mb-4">
              <View className="flex-row items-center bg-[#0066FF]/10 px-3 py-1.5 rounded-full">
                <BrainCircuit size={14} color="#0066FF" />
                <Text className="text-[#0066FF] text-[10px] font-black uppercase tracking-widest ml-1.5">
                  {item.match} AI Match
                </Text>
              </View>
              {item.urgency === 'High' && (
                <View className="flex-row items-center">
                  <ShieldAlert size={12} color="#EF4444" />
                  <Text className="text-[#EF4444] text-[10px] font-bold uppercase tracking-wider ml-1">
                    Critical Flaw
                  </Text>
                </View>
              )}
            </View>

            {/* Main Content Area */}
            <View className="flex-row">
              {/* Video Thumbnail Placeholder */}
              <View className="h-20 w-20 bg-[#0F172A] rounded-2xl items-center justify-center relative overflow-hidden">
                <View className="absolute inset-0 bg-[#0066FF]/20" />
                <Play size={24} color="#FFFFFF" className="ml-1 opacity-90" />
              </View>

              {/* Text Info */}
              <View className="flex-1 ml-4 justify-center">
                <Text className="text-[#94A3B8] text-[10px] font-black uppercase tracking-widest mb-1">
                  {item.type} Protocol
                </Text>
                <Text className="text-[#0F172A] font-bold text-lg leading-tight mb-2">
                  {item.title}
                </Text>
                <View className="flex-row items-center">
                  <Clock size={12} color="#64748B" />
                  <Text className="text-[#64748B] text-xs font-medium ml-1">
                    {item.duration} routine
                  </Text>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

export default Recommendations;
