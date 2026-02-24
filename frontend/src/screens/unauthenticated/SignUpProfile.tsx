import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import {
  ChevronLeft,
  Check,
  Activity,
  Globe,
  HeartPulse,
} from 'lucide-react-native';
import { ALERT_TYPE, Toast } from 'react-native-alert-notification';
import CountryPicker, {
  Country,
  CountryCode,
} from 'react-native-country-picker-modal';

const SignUpProfile: React.FC<{ navigation: any; route: any }> = ({
  navigation,
  route,
}) => {
  const { formData: previousData } = route.params;

  const [profileData, setProfileData] = useState({
    hasHandicap: '',
    handicapIndex: '',
    country: 'AU' as CountryCode,
    ageRange: '',
    physicalComfort: [] as string[],
  });

  const handleNext = () => {
    if (!profileData.hasHandicap) {
      Toast.show({
        type: ALERT_TYPE.DANGER,
        title: 'Calibration Incomplete',
        textBody: 'Please select your handicap status to proceed.',
      });
      return;
    }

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

    navigation.navigate('CoachSelect', {
      formData: { ...previousData, ...profileData, skillTier, coachingProfile },
    });
  };

  const toggleComfort = (option: string) => {
    setProfileData(prev => ({
      ...prev,
      physicalComfort: prev.physicalComfort.includes(option)
        ? prev.physicalComfort.filter(i => i !== option)
        : [...prev.physicalComfort, option],
    }));
  };

  // Reusable Option Component
  const OptionButton = ({ label, isSelected, onPress }: any) => (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      className={`flex-1 h-12 rounded-2xl border items-center justify-center mr-2 ${
        isSelected
          ? 'bg-[#0066FF]/10 border-[#0066FF]'
          : 'bg-[#F8FAFC] border-[#E2E8F0]'
      }`}
    >
      <Text
        className={`font-bold text-[11px] ${isSelected ? 'text-[#0066FF]' : 'text-[#64748B]'}`}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView className="flex-1 bg-[#F4F7FB]">
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View className="flex-row items-center justify-between px-6 py-4">
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          className="bg-white p-2.5 rounded-full shadow-sm border border-[#E2E8F0]"
        >
          <ChevronLeft size={20} color="#0F172A" />
        </TouchableOpacity>
        <View className="items-end">
          <Text className="text-[10px] font-black text-[#0066FF] uppercase tracking-widest">
            Phase 02 / 03
          </Text>
          <Text className="text-[9px] text-[#94A3B8] font-bold uppercase tracking-widest">
            Neural Tuning
          </Text>
        </View>
      </View>

      {/* Progress Bar */}
      <View className="px-6 mb-8">
        <View className="h-1.5 bg-[#E2E8F0] rounded-full overflow-hidden">
          <View
            className="h-full bg-[#0066FF] rounded-full"
            style={{ width: '66.66%' }}
          />
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} className="flex-1 px-8">
        <Text className="text-4xl font-black text-[#0F172A] tracking-tighter mb-2">
          Golf <Text className="text-[#0066FF]">Profile.</Text>
        </Text>
        <Text className="text-[#64748B] text-sm font-medium mb-10 tracking-wide">
          Calibrate the AI to match your specific swing style.
        </Text>

        {/* Section 1: Skill Tier */}
        <View className="bg-white rounded-[28px] p-5 shadow-sm border border-[#F1F5F9] mb-5">
          <View className="flex-row items-center mb-4">
            <Activity size={16} color="#0066FF" />
            <Text className="text-[#0F172A] font-black text-xs uppercase tracking-widest ml-2">
              Skill Tier
            </Text>
          </View>

          <Text className="text-[#94A3B8] text-[10px] font-black uppercase tracking-widest mb-3 ml-1">
            Do you have a handicap?
          </Text>
          <View className="flex-row mb-4">
            {['Yes', 'No', 'Not sure'].map(option => (
              <OptionButton
                key={option}
                label={option}
                isSelected={profileData.hasHandicap === option}
                onPress={() =>
                  setProfileData(prev => ({ ...prev, hasHandicap: option }))
                }
              />
            ))}
          </View>

          {profileData.hasHandicap === 'Yes' && (
            <TextInput
              placeholder="Enter Handicap Index (e.g. 14.2)"
              placeholderTextColor="#CBD5E1"
              value={profileData.handicapIndex}
              onChangeText={text =>
                setProfileData(prev => ({ ...prev, handicapIndex: text }))
              }
              className="bg-[#F8FAFC] px-4 h-14 rounded-2xl border border-[#E2E8F0] text-[#0F172A] font-bold"
              keyboardType="numeric"
            />
          )}
        </View>

        {/* Section 2: Biometrics */}
        <View className="bg-white rounded-[28px] p-5 shadow-sm border border-[#F1F5F9] mb-5">
          <View className="flex-row items-center mb-4">
            <Globe size={16} color="#0066FF" />
            <Text className="text-[#0F172A] font-black text-xs uppercase tracking-widest ml-2">
              Demographics
            </Text>
          </View>

          <Text className="text-[#94A3B8] text-[10px] font-black uppercase tracking-widest mb-3 ml-1">
            Age Group
          </Text>
          <View className="flex-row flex-wrap justify-between -mx-1 mb-4">
            {['Under 35', '35-49', '50-59', '60+'].map(range => (
              <View key={range} className="w-1/2 p-1">
                <OptionButton
                  label={range}
                  isSelected={profileData.ageRange === range}
                  onPress={() =>
                    setProfileData(prev => ({ ...prev, ageRange: range }))
                  }
                />
              </View>
            ))}
          </View>

          <Text className="text-[#94A3B8] text-[10px] font-black uppercase tracking-widest mb-2 ml-1">
            Location
          </Text>
          <CountryPicker
            countryCode={profileData.country}
            withFilter
            withFlag
            withCountryNameButton
            onSelect={(country: Country) =>
              setProfileData(prev => ({
                ...prev,
                country: country.cca2 as CountryCode,
              }))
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

        {/* Section 3: Physical Telemetry */}
        <View className="bg-white rounded-[28px] p-5 shadow-sm border border-[#F1F5F9] mb-5">
          <View className="flex-row items-center mb-4">
            <HeartPulse size={16} color="#0066FF" />
            <Text className="text-[#0F172A] font-black text-xs uppercase tracking-widest ml-2">
              Physical Comfort
            </Text>
          </View>

          {[
            'Full mobility',
            'Reduced flexibility',
            'Joint stiffness',
            'Previous injury',
          ].map(option => {
            const isSelected = profileData.physicalComfort.includes(option);
            return (
              <TouchableOpacity
                key={option}
                activeOpacity={0.7}
                onPress={() => toggleComfort(option)}
                className={`flex-row items-center p-4 mb-3 rounded-2xl border ${
                  isSelected
                    ? 'bg-[#0066FF]/5 border-[#0066FF]/40'
                    : 'bg-[#F8FAFC] border-[#E2E8F0]'
                }`}
              >
                <View
                  className={`w-5 h-5 rounded-lg border flex items-center justify-center mr-3 ${
                    isSelected
                      ? 'bg-[#0066FF] border-[#0066FF]'
                      : 'bg-white border-[#CBD5E1]'
                  }`}
                >
                  {isSelected && (
                    <Check size={12} color="white" strokeWidth={4} />
                  )}
                </View>
                <Text
                  className={`font-bold text-sm ${isSelected ? 'text-[#0F172A]' : 'text-[#64748B]'}`}
                >
                  {option}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <TouchableOpacity
          onPress={handleNext}
          activeOpacity={0.9}
          className="bg-[#0066FF] py-5 rounded-[24px] items-center shadow-lg shadow-blue-500/40 mt-4 mb-10"
        >
          <Text className="text-white font-black text-lg tracking-wide uppercase">
            Review & Continue
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SignUpProfile;
