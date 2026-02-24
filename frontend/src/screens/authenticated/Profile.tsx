import React, { useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import {
  Mail,
  LogOut,
  Settings,
  ChevronLeft,
  ShieldCheck,
  Fingerprint,
  Activity,
  Trophy,
  Target,
  Globe,
  Calendar,
  Clock,
  User,
  Dna,
  Heart, // Added for the Command Center
} from 'lucide-react-native';

import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../store/slices/authSlice';
import { RootState } from '../../store/store';
import defaultprofilepic from '../../assets/profile.jpeg';
import { UserData } from '../../types/profile-types';

const Profile = ({ navigation }: any) => {
  const dispatch = useDispatch();

  const { userdata } = useSelector((state: RootState) => state.auth) as {
    userdata: UserData;
  };

  useEffect(() => {
    if (!userdata) {
      dispatch(logout());
    }
  }, [userdata, dispatch]);

  const handleLogout = () => dispatch(logout());
  const handleUpdateProfile = () => navigation.navigate('UpdateProfile');

  const profileData = [
    { label: 'User ID', value: userdata?.id, icon: Fingerprint },
    {
      label: 'Coaching Profile',
      value: userdata?.profile?.coachingProfile,
      icon: Activity,
    },
    { label: 'Skill Tier', value: userdata?.profile?.skillTier, icon: Trophy },
    {
      label: 'Handicap Index',
      value: userdata?.profile?.handicapIndex,
      icon: Target,
    },
    { label: 'Country', value: userdata?.profile?.country, icon: Globe },
    { label: 'Age Range', value: userdata?.profile?.ageRange, icon: Calendar },
    {
      label: 'Joined Network',
      value: userdata?.createdAt
        ? new Date(userdata.createdAt).toLocaleDateString()
        : null,
      icon: Clock,
    },
    { label: 'Selected Coach', value: userdata?.selectedCoach, icon: User },
    {
      label: 'Physical Comfort',
      value: userdata?.profile?.physicalComfort?.length
        ? userdata.profile.physicalComfort.join(', ')
        : null,
      fullWidth: true,
      icon: Dna,
    },
  ];

  return (
    <SafeAreaView className="flex-1 bg-[#F4F7FB]">
      <StatusBar barStyle="dark-content" backgroundColor="#F4F7FB" />

      {/* Sleek Top Navigation */}
      <View className="flex-row items-center justify-between px-6 py-4">
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => navigation.goBack()}
          className="bg-white p-2.5 rounded-full shadow-sm border border-[#E2E8F0]"
        >
          <ChevronLeft size={20} color="#0F172A" />
        </TouchableOpacity>
        <Text className="text-sm font-black text-[#0F172A] tracking-[2px] uppercase">
          Player Profile
        </Text>
        <View className="w-10" />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 140 }}
        className="px-6 pt-2"
      >
        {/* Main Identity Card */}
        <View className="bg-white rounded-[32px] p-6 shadow-[0_8px_30px_rgba(15,23,42,0.04)] border border-[#F1F5F9] items-center mb-8 relative overflow-hidden">
          <View className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-[#0066FF]/10 to-transparent" />

          <View className="relative mt-2 mb-4">
            <View className="bg-white p-1 rounded-full shadow-sm border border-[#E2E8F0]">
              <Image
                source={defaultprofilepic}
                className="h-24 w-24 rounded-full"
                resizeMode="cover"
              />
            </View>
            <View className="absolute bottom-1 right-1 h-5 w-5 bg-[#0066FF] rounded-full border-[3px] border-white shadow-sm" />
          </View>

          <Text className="text-2xl font-black text-[#0F172A] tracking-tight mb-1">
            {userdata?.username || 'Unknown Athlete'}
          </Text>

          <View className="flex-row items-center bg-[#F1F5F9] px-3 py-1.5 rounded-full mb-4">
            <Mail size={12} color="#64748B" />
            <Text className="text-[#64748B] text-xs font-bold ml-2">
              {userdata?.email || 'No email provided'}
            </Text>
          </View>

          <View className="flex-row items-center bg-[#0066FF]/5 px-3 py-1 rounded-full border border-[#0066FF]/10">
            <ShieldCheck size={14} color="#0066FF" />
            <Text className="text-[#0066FF] text-[10px] font-black uppercase tracking-widest ml-1.5">
              Verified User
            </Text>
          </View>
        </View>

        {/* Section Title */}
        <View className="flex-row items-center mb-5">
          <View className="h-1.5 w-1.5 rounded-full bg-[#0066FF] mr-2" />
          <Text className="text-[#0F172A] text-lg font-black tracking-wide">
            Telemetrics & Data
          </Text>
        </View>

        {/* Grid Layout */}
        <View className="flex-row flex-wrap justify-between">
          {profileData.map((item, index) => {
            const hasData =
              item.value !== undefined &&
              item.value !== null &&
              item.value !== '';
            const IconComponent = item.icon;

            return (
              <View
                key={item.label || index}
                className={`bg-white rounded-2xl p-4 mb-4 shadow-sm border border-[#F1F5F9] overflow-hidden ${
                  item.fullWidth ? 'w-full' : 'w-[48%]'
                }`}
              >
                <View
                  className={`absolute left-0 top-4 bottom-4 w-[3px] rounded-r-full ${hasData ? 'bg-[#0066FF]/80' : 'bg-[#E2E8F0]'}`}
                />

                <View className="flex-row items-center mb-2 pl-2">
                  <IconComponent
                    size={12}
                    color={hasData ? '#0066FF' : '#94A3B8'}
                  />
                  <Text className="text-[#94A3B8] text-[10px] font-black uppercase tracking-widest ml-1.5">
                    {item.label}
                  </Text>
                </View>

                <Text
                  className={`font-bold text-base pl-2 ${
                    hasData
                      ? 'text-[#0F172A]'
                      : 'text-[#94A3B8] italic opacity-70'
                  }`}
                  selectable
                >
                  {hasData ? String(item.value) : 'Uncalibrated'}
                </Text>
              </View>
            );
          })}
        </View>

        {/* --- COMMAND CENTER (NEW) --- */}
        <View className="flex-row items-center mt-6 mb-5">
          <View className="h-1.5 w-1.5 rounded-full bg-[#0066FF] mr-2" />
          <Text className="text-[#0F172A] text-lg font-black tracking-wide">
            Command Center
          </Text>
        </View>

        <View className="mb-8">
          {/* History / Activity Link */}
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => navigation.navigate('Activity' as never)}
            className="bg-white rounded-2xl p-4 shadow-sm border border-[#F1F5F9] flex-row items-center justify-between mb-3"
          >
            <View className="flex-row items-center">
              <View className="bg-[#0066FF]/10 p-2.5 rounded-xl mr-4">
                <Activity size={20} color="#0066FF" />
              </View>
              <Text className="text-[#0F172A] font-bold text-base">
                Neural Log (History)
              </Text>
            </View>
            <ChevronLeft
              size={20}
              color="#CBD5E1"
              style={{ transform: [{ rotate: '180deg' }] }}
            />
          </TouchableOpacity>

          {/* Recommendations Link */}
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => navigation.navigate('Recommendations' as never)}
            className="bg-white rounded-2xl p-4 shadow-sm border border-[#F1F5F9] flex-row items-center justify-between mb-3"
          >
            <View className="flex-row items-center">
              <View className="bg-[#10B981]/10 p-2.5 rounded-xl mr-4">
                <Target size={20} color="#10B981" />
              </View>
              <Text className="text-[#0F172A] font-bold text-base">
                AI Prescriptions
              </Text>
            </View>
            <ChevronLeft
              size={20}
              color="#CBD5E1"
              style={{ transform: [{ rotate: '180deg' }] }}
            />
          </TouchableOpacity>

          {/* Favourite Videos Link */}
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => navigation.navigate('FavouriteVideos' as never)}
            className="bg-white rounded-2xl p-4 shadow-sm border border-[#F1F5F9] flex-row items-center justify-between"
          >
            <View className="flex-row items-center">
              <View className="bg-[#EF4444]/10 p-2.5 rounded-xl mr-4">
                <Heart size={20} color="#EF4444" />
              </View>
              <Text className="text-[#0F172A] font-bold text-base">
                Saved Media
              </Text>
            </View>
            <ChevronLeft
              size={20}
              color="#CBD5E1"
              style={{ transform: [{ rotate: '180deg' }] }}
            />
          </TouchableOpacity>
        </View>
        {/* --- END COMMAND CENTER --- */}
      </ScrollView>

      {/* Sticky Bottom Actions */}
      <View className="absolute bottom-0 left-0 right-0 px-6 py-6 bg-white/95 border-t border-[#F1F5F9] shadow-[0_-10px_40px_rgba(15,23,42,0.05)]">
        <View className="flex-row items-center">
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={handleUpdateProfile}
            className="flex-1 bg-[#0066FF] py-4 rounded-2xl flex-row items-center justify-center shadow-lg shadow-blue-500/20 mr-3"
          >
            <Settings size={18} color="white" />
            <Text className="text-white font-black ml-2 tracking-wide">
              Update Parameters
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={handleLogout}
            className="bg-[#FEF2F2] w-[60px] h-[56px] items-center justify-center rounded-2xl border border-[#FECACA]"
          >
            <LogOut size={20} color="#EF4444" />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Profile;
