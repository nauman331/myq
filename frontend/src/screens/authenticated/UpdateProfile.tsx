import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import {
  ChevronLeft,
  Save,
  Activity,
  Globe,
  HeartPulse,
  User,
  Check,
} from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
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
        title: 'Calibration Complete',
        textBody: 'Your telemetrics have been successfully updated.',
      });
      navigation.goBack();
    } catch (err: any) {
      Toast.show({
        type: ALERT_TYPE.DANGER,
        title: 'Error',
        textBody: err.message || 'Failed to update parameters.',
      });
    }
  };

  // Reusable component for sleek toggle buttons
  const OptionButton = ({ label, isSelected, onPress, flex = true }: any) => (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      className={`h-12 rounded-2xl border items-center justify-center mb-3 ${flex ? 'flex-1 mx-1' : 'px-6'} ${
        isSelected
          ? 'bg-[#0066FF]/10 border-[#0066FF]'
          : 'bg-[#F8FAFC] border-[#E2E8F0]'
      }`}
    >
      <Text
        className={`font-bold text-sm ${isSelected ? 'text-[#0066FF]' : 'text-[#64748B]'}`}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );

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
          System Params
        </Text>
        <View className="w-10" />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        className="flex-1 px-6 pt-2 pb-32"
      >
        {/* Header Title */}
        <View className="mb-8">
          <Text className="text-3xl font-black text-[#0F172A] tracking-tight">
            Calibrate <Text className="text-[#0066FF]">Data.</Text>
          </Text>
          <Text className="text-sm text-[#64748B] mt-1 tracking-wide">
            Refine your physical inputs for optimal AI analysis.
          </Text>
        </View>

        {/* Card 1: Skill Baseline */}
        <View className="bg-white rounded-[24px] p-5 mb-5 shadow-sm border border-[#F1F5F9]">
          <View className="flex-row items-center mb-4">
            <Activity size={16} color="#0F172A" />
            <Text className="text-[#0F172A] font-black text-base ml-2">
              Skill Baseline
            </Text>
          </View>

          <Text className="text-[#94A3B8] text-[10px] font-black uppercase tracking-widest mb-3">
            Do you have a handicap?
          </Text>
          <View className="flex-row justify-between -mx-1">
            {['Yes', 'No', 'Not sure'].map(option => (
              <OptionButton
                key={option}
                label={option}
                isSelected={profileData.hasHandicap === option}
                onPress={() => handleChange('hasHandicap', option)}
              />
            ))}
          </View>

          {profileData.hasHandicap === 'Yes' && (
            <View className="mt-2">
              <Text className="text-[#94A3B8] text-[10px] font-black uppercase tracking-widest mb-2">
                Handicap Index
              </Text>
              <TextInput
                placeholder="0.0"
                placeholderTextColor="#CBD5E1"
                value={profileData.handicapIndex}
                onChangeText={text => handleChange('handicapIndex', text)}
                className="bg-[#F8FAFC] px-4 h-14 rounded-2xl border border-[#E2E8F0] text-[#0F172A] font-bold text-lg focus:border-[#0066FF]"
                keyboardType="numeric"
              />
            </View>
          )}
        </View>

        {/* Card 2: Demographics */}
        <View className="bg-white rounded-[24px] p-5 mb-5 shadow-sm border border-[#F1F5F9]">
          <View className="flex-row items-center mb-4">
            <Globe size={16} color="#0F172A" />
            <Text className="text-[#0F172A] font-black text-base ml-2">
              Demographics
            </Text>
          </View>

          <Text className="text-[#94A3B8] text-[10px] font-black uppercase tracking-widest mb-3">
            Age Range (Optional)
          </Text>
          <View className="flex-row flex-wrap justify-between -mx-1">
            {['Under 35', '35-49', '50-59', '60+'].map(range => (
              <View key={range} className="w-1/2">
                <OptionButton
                  label={range}
                  isSelected={profileData.ageRange === range}
                  onPress={() => handleChange('ageRange', range)}
                />
              </View>
            ))}
          </View>

          <Text className="text-[#94A3B8] text-[10px] font-black uppercase tracking-widest mb-2 mt-2">
            Region
          </Text>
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
              height: 56,
              justifyContent: 'center',
              paddingHorizontal: 16,
              borderWidth: 1,
              borderColor: '#E2E8F0',
              borderRadius: 16,
              backgroundColor: '#F8FAFC',
            }}
          />
        </View>

        {/* Card 3: Physical Telemetry */}
        <View className="bg-white rounded-[24px] p-5 mb-5 shadow-sm border border-[#F1F5F9]">
          <View className="flex-row items-center mb-4">
            <HeartPulse size={16} color="#0F172A" />
            <Text className="text-[#0F172A] font-black text-base ml-2">
              Physical Telemetry
            </Text>
          </View>

          <Text className="text-[#94A3B8] text-[10px] font-black uppercase tracking-widest mb-4">
            Select all that apply (Optional)
          </Text>

          {[
            'Full mobility',
            'Reduced flexibility',
            'Reduced swing speed',
            'Joint stiffness',
            'Previous injury',
            'Prefer smooth, controlled swings',
          ].map(option => {
            const isSelected = profileData.physicalComfort.includes(option);
            return (
              <TouchableOpacity
                key={option}
                activeOpacity={0.7}
                onPress={() => toggleComfort(option)}
                className={`flex-row items-center p-4 mb-3 rounded-2xl border ${
                  isSelected
                    ? 'bg-[#0066FF]/5 border-[#0066FF]/30'
                    : 'bg-[#F8FAFC] border-[#E2E8F0]'
                }`}
              >
                <View
                  className={`w-6 h-6 rounded-lg border flex items-center justify-center mr-3 ${
                    isSelected
                      ? 'bg-[#0066FF] border-[#0066FF]'
                      : 'bg-white border-[#CBD5E1]'
                  }`}
                >
                  {isSelected && (
                    <Check size={14} color="white" strokeWidth={3} />
                  )}
                </View>
                <Text
                  className={`flex-1 font-semibold ${isSelected ? 'text-[#0F172A]' : 'text-[#64748B]'}`}
                >
                  {option}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Card 4: Neural Coach Preference */}
        <View className="bg-white rounded-[24px] p-5 mb-24 shadow-sm border border-[#F1F5F9]">
          <View className="flex-row items-center mb-4">
            <User size={16} color="#0F172A" />
            <Text className="text-[#0F172A] font-black text-base ml-2">
              Voice Coach Engine
            </Text>
          </View>

          <Text className="text-[#94A3B8] text-[10px] font-black uppercase tracking-widest mb-3">
            Select Voice Profile
          </Text>
          <View className="flex-row justify-between -mx-1">
            {['male', 'female'].map(option => (
              <OptionButton
                key={option}
                label={option === 'male' ? 'Male Voice' : 'Female Voice'}
                isSelected={profileData.selectedCoach === option}
                onPress={() => handleChange('selectedCoach', option)}
              />
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Floating Bottom Action Bar */}
      <View className="absolute bottom-0 left-0 right-0 px-6 py-6 bg-white/95 border-t border-[#F1F5F9] shadow-[0_-10px_40px_rgba(15,23,42,0.05)]">
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={handleSubmit}
          className="w-full bg-[#0066FF] py-4 rounded-2xl flex-row items-center justify-center shadow-lg shadow-blue-500/20"
        >
          <Save size={18} color="white" />
          <Text className="text-white font-black ml-2 tracking-wide text-lg">
            Save Parameters
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default UpdateProfile;
