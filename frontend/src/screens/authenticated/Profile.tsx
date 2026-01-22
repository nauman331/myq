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

const Profile = () => {
  const dispatch = useDispatch();
  const { userdata } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    if (!userdata) {
      dispatch(logout());
    }
  }, [userdata]);

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <View className="flex-1 bg-blue-950">
      {/* Header */}
      <View className="px-6 pt-12 pb-6">
        <View className="items-center">
          <View className="bg-white rounded-full h-24 w-24 items-center justify-center shadow-lg mb-4">
            <Image
              source={defaultprofilepic}
              alt="default profile pic"
              className="h-24 w-24 rounded-full"
            />
          </View>
          <Text className="text-3xl font-bold text-white mb-2">
            {userdata?.username}
          </Text>
          <Text className="text-lg text-sky-200">
            Manage your account settings
          </Text>
        </View>
      </View>

      {/* Content Card */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        className="flex-1 bg-white rounded-t-[32px] px-6 pt-8"
      >
        {/* Profile Info Section */}
        <View className="mb-6">
          <Text className="font-bold text-gray-700 mb-4 text-lg">
            Account Information
          </Text>

          <View className="bg-gray-50 p-4 rounded-2xl border border-gray-200 mb-3">
            <View className="flex-row items-center">
              <View className="bg-blue-100 p-3 rounded-full mr-3">
                <User color="#0c4a6e" size={20} />
              </View>
              <View className="flex-1">
                <Text className="text-gray-500 text-xs font-semibold mb-1">
                  Username
                </Text>
                <Text className="text-gray-900 font-semibold text-base">
                  {userdata?.username}
                </Text>
              </View>
            </View>
          </View>

          <View className="bg-gray-50 p-4 rounded-2xl border border-gray-200 mb-3">
            <View className="flex-row items-center">
              <View className="bg-blue-100 p-3 rounded-full mr-3">
                <Mail color="#0c4a6e" size={20} />
              </View>
              <View className="flex-1">
                <Text className="text-gray-500 text-xs font-semibold mb-1">
                  Email
                </Text>
                <Text className="text-gray-900 font-semibold text-base">
                  {userdata?.email}
                </Text>
              </View>
            </View>
          </View>

          <View className="bg-gray-50 p-4 rounded-2xl border border-gray-200 mb-3">
            <View className="flex-row items-center">
              <View className="bg-blue-100 p-3 rounded-full mr-3">
                <Phone color="#0c4a6e" size={20} />
              </View>
              <View className="flex-1">
                <Text className="text-gray-500 text-xs font-semibold mb-1">
                  Phone
                </Text>
                <Text className="text-gray-900 font-semibold text-base">
                  {userdata?.phone || 'Not Provided'}
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Stats Section */}
        <View className="mb-6">
          <Text className="font-bold text-gray-700 mb-4 text-lg">
            Your Stats
          </Text>
          <View className="flex-row justify-between">
            <View className="bg-blue-50 flex-1 p-4 rounded-2xl border border-blue-200 mr-2">
              <Award color="#0c4a6e" size={24} />
              <Text className="text-gray-500 text-xs font-semibold mt-2">
                Sessions
              </Text>
              <Text className="text-blue-950 font-bold text-2xl">
                {userdata?.sessions || 0}
              </Text>
            </View>
            <View className="bg-green-50 flex-1 p-4 rounded-2xl border border-green-200 ml-2">
              <Award color="#059669" size={24} />
              <Text className="text-gray-500 text-xs font-semibold mt-2">
                Improvements
              </Text>
              <Text className="text-green-700 font-bold text-2xl">
                {userdata?.improvements || 0}
              </Text>
            </View>
          </View>
        </View>

        {/* Actions */}
        <View className="mb-8">
          <TouchableOpacity
            className="flex-row items-center bg-gray-50 px-4 py-4 rounded-2xl border border-gray-200 mb-3"
            activeOpacity={0.7}
          >
            <View className="bg-blue-100 p-3 rounded-full mr-3">
              <Settings color="#0c4a6e" size={20} />
            </View>
            <Text className="text-gray-900 font-semibold text-base flex-1">
              Settings
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleLogout}
            className="flex-row items-center bg-red-50 px-4 py-4 mb-20 rounded-2xl border border-red-200"
            activeOpacity={0.7}
          >
            <View className="bg-red-100 p-3 rounded-full mr-3">
              <LogOut color="#dc2626" size={20} />
            </View>
            <Text className="text-red-600 font-semibold text-base flex-1">
              Logout
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default Profile;
