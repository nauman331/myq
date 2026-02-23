import { View, Text, TouchableOpacity, ScrollView, Image } from 'react-native';
import React, { useEffect } from 'react';
import {
  User,
  Mail,
  Phone,
  LogOut,
  Settings,
  Award,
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

  const handleLogout = () => {
    dispatch(logout());
  };

  const handleUpdateProfile = () => {
    navigation.navigate('UpdateProfile');
  };

  return (
    <View className="flex-1 bg-gradient-to-b from-blue-900 to-blue-700">
      {/* Header */}
      <View className="px-6 pt-14 pb-8">
        <View className="items-center">
          <View className="bg-white rounded-full h-28 w-28 items-center justify-center shadow-2xl mb-4 border-4 border-blue-300">
            <Image
              source={defaultprofilepic}
              alt="default profile pic"
              className="h-28 w-28 rounded-full"
              style={{ resizeMode: 'cover' }}
            />
          </View>
          <Text className="text-3xl font-extrabold text-white mb-1 tracking-wide">
            {userdata?.username}
          </Text>
          <Text className="text-base text-blue-200 mb-2">
            {userdata?.email}
          </Text>
          <Text className="text-lg text-blue-100 font-medium">
            Manage your account settings
          </Text>
        </View>
      </View>

      {/* Content Card */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        className="flex-1 bg-white rounded-t-[36px] px-6 pt-10 shadow-2xl"
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        {/* Profile Info Section */}
        <View className="mb-8">
          <Text className="font-extrabold text-blue-900 mb-6 text-xl tracking-wide">
            Account Information
          </Text>

          {/* Info List */}
          {[
            {
              label: 'Username',
              value: userdata?.username,
              icon: <User color="#0c4a6e" size={22} />,
            },
            {
              label: 'Email',
              value: userdata?.email,
              icon: <Mail color="#0c4a6e" size={22} />,
            },
            {
              label: 'Country',
              value: userdata?.profile?.country || 'Not Provided',
              icon: <User color="#0c4a6e" size={22} />,
            },
            {
              label: 'Age Range',
              value: userdata?.profile?.ageRange || 'Not Provided',
              icon: <User color="#0c4a6e" size={22} />,
            },
            {
              label: 'Coaching Profile',
              value: userdata?.profile?.coachingProfile || 'Not Provided',
              icon: <User color="#0c4a6e" size={22} />,
            },
            {
              label: 'Skill Tier',
              value: userdata?.profile?.skillTier || 'Not Provided',
              icon: <Award color="#0c4a6e" size={22} />,
            },
            {
              label: 'Handicap Index',
              value: userdata?.profile?.handicapIndex || 'Not Provided',
              icon: <Award color="#0c4a6e" size={22} />,
            },
            {
              label: 'Has Handicap',
              value: userdata?.profile?.hasHandicap || 'Not Provided',
              icon: <Award color="#0c4a6e" size={22} />,
            },
            {
              label: 'Physical Comfort',
              value: userdata?.profile?.physicalComfort?.length
                ? userdata.profile.physicalComfort.join(', ')
                : 'Not Provided',
              icon: <Award color="#0c4a6e" size={22} />,
            },
          ].map((item, idx) => (
            <View
              key={item.label}
              className={`flex-row items-center bg-gray-50 p-4 rounded-2xl border border-gray-200 mb-3 ${idx === 0 ? 'mt-0' : ''}`}
              style={{ elevation: 2 }}
            >
              <View className="bg-blue-100 p-3 rounded-full mr-3">
                {item.icon}
              </View>
              <View className="flex-1">
                <Text className="text-gray-500 text-xs font-semibold mb-1">
                  {item.label}
                </Text>
                <Text className="text-gray-900 font-semibold text-base">
                  {item.value}
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* Actions */}
        <View className="mb-8">
          <TouchableOpacity
            className="flex-row items-center bg-blue-50 px-4 py-4 rounded-2xl border border-blue-200 mb-3 shadow"
            activeOpacity={0.8}
            onPress={handleUpdateProfile}
          >
            <View className="bg-blue-100 p-3 rounded-full mr-3">
              <Settings color="#0c4a6e" size={22} />
            </View>
            <Text className="text-blue-900 font-bold text-base flex-1">
              Update Profile
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleLogout}
            className="flex-row items-center bg-red-50 px-4 py-4 mb-20 rounded-2xl border border-red-200 shadow"
            activeOpacity={0.8}
          >
            <View className="bg-red-100 p-3 rounded-full mr-3">
              <LogOut color="#dc2626" size={22} />
            </View>
            <Text className="text-red-600 font-bold text-base flex-1">
              Logout
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default Profile;
