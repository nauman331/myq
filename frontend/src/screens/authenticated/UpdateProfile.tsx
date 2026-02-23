import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  StatusBar,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store/store';
import { UserData } from '../../types/profile-types';
import { useSubmit } from '../../apiHooks/useSubmit';
import { setuser } from '../../store/slices/authSlice';
import CountryPicker, {
  Country,
  CountryCode,
} from 'react-native-country-picker-modal';
import { ALERT_TYPE, Toast } from 'react-native-alert-notification';

const UpdateProfile = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const { userdata } = useSelector((state: RootState) => state.auth) as {
    userdata: UserData;
  };

  const [profileData, setProfileData] = useState({
    hasHandicap: userdata?.profile?.hasHandicap || '',
    handicapIndex: userdata?.profile?.handicapIndex || '',
    country: (userdata?.profile?.country as CountryCode) || '',
    ageRange: userdata?.profile?.ageRange || '',
    physicalComfort: userdata?.profile?.physicalComfort || [],
    selectedCoach: userdata?.selectedCoach || '',
  });

  const updateProfileMutation = useSubmit({
    method: 'PUT',
    endpoint: '/api/v1/auth/me',
    isAuth: true,
  });

  // Derived fields
  let skillTier = 'Beginner';
  if (profileData.hasHandicap === 'Yes') skillTier = 'Advanced';
  else if (profileData.hasHandicap === 'Not sure') skillTier = 'Intermediate';

  let coachingProfile = 'Standard';
  if (
    profileData.physicalComfort.some(flag =>
      ['Reduced swing speed', 'Joint stiffness', 'Previous injury'].includes(
        flag,
      ),
    )
  ) {
    coachingProfile = 'Mobility-Aware';
  } else if (
    profileData.physicalComfort.includes('Prefer smooth, controlled swings')
  ) {
    coachingProfile = 'Smooth Swing';
  }

  const handleChange = (key: keyof typeof profileData, value: any) => {
    setProfileData(prev => ({ ...prev, [key]: value }));
  };

  const toggleComfort = (option: string) => {
    setProfileData(prev => ({
      ...prev,
      physicalComfort: prev.physicalComfort.includes(option)
        ? prev.physicalComfort.filter(i => i !== option)
        : [...prev.physicalComfort, option],
    }));
  };

  const handleSubmit = async () => {
    try {
      const payload = {
        username: userdata.username,
        profile: {
          ...profileData,
          skillTier,
          coachingProfile,
        },
        selectedCoach: profileData.selectedCoach,
      };
      const res = await updateProfileMutation.mutateAsync(payload);
      if (res && res.user) {
        dispatch(setuser(res.user));
      }
      Toast.show({
        type: ALERT_TYPE.SUCCESS,
        title: 'Success',
        textBody: 'Profile updated successfully!',
      });
    } catch (err: any) {
      Toast.show({
        type: ALERT_TYPE.DANGER,
        title: 'Error',
        textBody: err.message || 'Failed to update profile',
      });
    }
  };

  return (
    <View className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" />
      <View className="flex-row items-center justify-between px-5 pt-14 pb-4">
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          className="flex-row items-center"
        >
          <ArrowLeft color="#1E40AF" size={24} />
          <Text className="text-accent-blue font-semibold text-base ml-2">
            Back
          </Text>
        </TouchableOpacity>
        <Text className="text-gray-700 font-semibold">Edit Profile</Text>
      </View>
      <ScrollView
        showsVerticalScrollIndicator={false}
        className="flex-1 px-5 pt-10"
      >
        <Text className="text-3xl font-bold text-blue-900 mb-6">
          Update Profile
        </Text>

        {/* Handicap */}
        <Text className="text-gray-700 font-semibold mb-2">
          Do you have a handicap?
        </Text>
        <View className="flex-row mb-4">
          {['Yes', 'No', 'Not sure'].map(option => (
            <TouchableOpacity
              key={option}
              onPress={() => handleChange('hasHandicap', option)}
              className={`flex-1 h-12 rounded-xl border-2 items-center justify-center mr-2 ${
                profileData.hasHandicap === option
                  ? 'bg-accent-blue border-accent-blue'
                  : 'bg-gray-50 border-gray-200'
              }`}
            >
              <Text
                className={`font-semibold ${profileData.hasHandicap === option ? 'text-white' : 'text-gray-700'}`}
              >
                {option}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {profileData.hasHandicap === 'Yes' && (
          <View className="mb-4">
            <Text className="text-gray-700 font-semibold mb-2">
              Handicap Index
            </Text>
            <TextInput
              placeholder="Enter your handicap index"
              placeholderTextColor="#9ca3af"
              value={profileData.handicapIndex}
              onChangeText={text => handleChange('handicapIndex', text)}
              className="bg-gray-50 px-4 h-12 rounded-xl border border-gray-200 text-gray-900"
              keyboardType="numeric"
            />
          </View>
        )}

        {/* Age Range */}
        <Text className="text-gray-700 font-semibold mb-2">
          Age Range (optional)
        </Text>
        <View className="flex-row mb-4">
          {['Under 35', '35-49', '50-59', '60+'].map(range => (
            <TouchableOpacity
              key={range}
              onPress={() => handleChange('ageRange', range)}
              className={`flex-1 h-10 rounded-lg border items-center justify-center mr-2 ${
                profileData.ageRange === range
                  ? 'bg-accent-blue border-accent-blue'
                  : 'bg-gray-50 border-gray-200'
              }`}
            >
              <Text
                className={`text-sm font-medium ${profileData.ageRange === range ? 'text-white' : 'text-gray-700'}`}
              >
                {range}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Country Picker */}
        <Text className="text-gray-700 font-semibold mb-2">Country</Text>
        <CountryPicker
          countryCode={profileData.country}
          withFilter
          withFlag
          withCountryNameButton
          withAlphaFilter
          withCallingCode={false}
          onSelect={(country: Country) =>
            handleChange('country', country.cca2 as CountryCode)
          }
          containerButtonStyle={{
            height: 50,
            justifyContent: 'center',
            paddingHorizontal: 15,
            borderWidth: 1,
            borderColor: '#e5e7eb',
            borderRadius: 12,
            backgroundColor: '#f9fafb',
            marginBottom: 20,
          }}
        />

        {/* Physical Comfort */}
        <Text className="text-gray-700 font-semibold mb-2">
          Physical Comfort (optional)
        </Text>
        {[
          'Full mobility',
          'Reduced flexibility',
          'Reduced swing speed',
          'Joint stiffness',
          'Previous injury',
          'Prefer smooth, controlled swings',
        ].map(option => (
          <TouchableOpacity
            key={option}
            onPress={() => toggleComfort(option)}
            className="flex-row items-center mb-3"
          >
            <View
              className={`w-5 h-5 rounded border-2 mr-3 items-center justify-center ${
                profileData.physicalComfort.includes(option)
                  ? 'bg-accent-blue border-accent-blue'
                  : 'border-gray-300'
              }`}
            >
              {profileData.physicalComfort.includes(option) && (
                <Text className="text-white text-xs">✓</Text>
              )}
            </View>
            <Text className="text-gray-700">{option}</Text>
          </TouchableOpacity>
        ))}

        {/* Coach Selection */}
        <Text className="text-gray-700 font-semibold mb-2 mt-4">Coach</Text>
        <View className="flex-row mb-6">
          {['male', 'female'].map(option => (
            <TouchableOpacity
              key={option}
              onPress={() => handleChange('selectedCoach', option)}
              className={`flex-1 h-12 rounded-xl border-2 items-center justify-center mr-2 ${
                profileData.selectedCoach === option
                  ? 'bg-accent-blue border-accent-blue'
                  : 'bg-gray-50 border-gray-200'
              }`}
            >
              <Text
                className={`font-semibold ${profileData.selectedCoach === option ? 'text-white' : 'text-gray-700'}`}
              >
                {option === 'male' ? 'Male Coach' : 'Female Coach'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          className="bg-blue-700 py-4 rounded-2xl mt-6 shadow items-center"
          activeOpacity={0.8}
          onPress={handleSubmit}
        >
          <Text className="text-white font-bold text-lg">Save Changes</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default UpdateProfile;
