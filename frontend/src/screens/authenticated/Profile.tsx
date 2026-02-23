import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Image } from 'react-native';
import {
  User,
  Mail,
  Award,
  LogOut,
  Settings,
  ArrowLeft,
} from 'lucide-react-native';

import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../store/slices/authSlice';
import { RootState } from '../../store/store';
import defaultprofilepic from '../../assets/profile.jpeg';
import { UserData } from '../../types/profile-types';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';

const Profile = () => {
  const dispatch = useDispatch();

  type AuthStackParamList = {
    Home: undefined;
    Activity: undefined;
    Camera: undefined;
    Profile: undefined;
    UpdateProfile: undefined;
    Result: undefined;
    SpeakScreen: undefined;
  };

  const navigation = useNavigation<StackNavigationProp<AuthStackParamList>>();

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
    { label: 'User ID', value: userdata?.id },
    { label: 'Username', value: userdata?.username },
    { label: 'Email', value: userdata?.email },
    { label: 'Selected Coach', value: userdata?.selectedCoach },
    {
      label: 'Created At',
      value: userdata?.createdAt
        ? new Date(userdata.createdAt).toLocaleString()
        : null,
    },
    { label: 'Country', value: userdata?.profile?.country },
    { label: 'Age Range', value: userdata?.profile?.ageRange },
    { label: 'Coaching Profile', value: userdata?.profile?.coachingProfile },
    { label: 'Skill Tier', value: userdata?.profile?.skillTier },
    { label: 'Handicap Index', value: userdata?.profile?.handicapIndex },
    { label: 'Has Handicap', value: userdata?.profile?.hasHandicap },
    {
      label: 'Physical Comfort',
      value: userdata?.profile?.physicalComfort?.length
        ? userdata.profile.physicalComfort.join(', ')
        : null,
      fullWidth: true,
    },
  ];

  return (
    <View className="flex-1 bg-slate-100">
      {/* Header */}
      <View className="bg-slate-900 pt-16 pb-8 px-6 rounded-b-[30px]">
        {/* Back Arrow */}
        <TouchableOpacity
          className="absolute left-4 top-16 z-10 p-2"
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
        >
          <ArrowLeft size={24} color="white" />
        </TouchableOpacity>
        <View className="items-center">
          <View className="relative">
            <Image
              source={defaultprofilepic}
              className="h-24 w-24 rounded-full border-4 border-white"
              resizeMode="cover"
            />
          </View>

          <Text className="text-white text-2xl font-bold mt-4">
            {userdata?.username}
          </Text>

          <View className="flex-row items-center mt-2">
            <Mail size={14} color="#cbd5e1" />
            <Text className="text-slate-300 ml-2 text-sm">
              {userdata?.email}
            </Text>
          </View>
        </View>
      </View>

      {/* Content */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 140 }}
        className="px-5 pt-6"
      >
        {/* Section Title */}
        <Text className="text-slate-800 text-lg font-bold mb-4">
          Account Information
        </Text>

        {/* Grid Layout */}
        <View className="flex-row flex-wrap justify-between">
          {profileData.map(item => (
            <View
              key={item.label}
              className={`bg-white rounded-2xl p-4 mb-4 shadow-sm border border-slate-200 ${
                item.fullWidth ? 'w-full' : 'w-[48%]'
              }`}
            >
              <Text className="text-slate-500 text-xs font-semibold mb-1">
                {item.label}
              </Text>
              <Text
                className="text-slate-900 font-semibold text-base"
                selectable
              >
                {item.value !== undefined &&
                item.value !== null &&
                item.value !== ''
                  ? String(item.value)
                  : 'Not Provided'}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Sticky Bottom Actions */}
      <View className="absolute bottom-6 left-5 right-5 flex-row items-center">
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={handleUpdateProfile}
          className="flex-1 bg-blue-600 py-4 rounded-xl flex-row items-center justify-center mr-3 shadow-md"
        >
          <Settings size={18} color="white" />
          <Text className="text-white font-semibold ml-2">Update Profile</Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={handleLogout}
          className="bg-red-100 p-4 rounded-xl border border-red-200"
        >
          <LogOut size={18} color="#dc2626" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Profile;
