import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  StatusBar,
} from 'react-native';
import React, { useState } from 'react';
import { ArrowLeft, ChevronDown } from 'lucide-react-native';
import { ALERT_TYPE, Toast } from 'react-native-alert-notification';

const SignUpProfile: React.FC<{ navigation: any; route: any }> = ({
  navigation,
  route,
}) => {
  const { formData: previousData } = route.params;

  const [profileData, setProfileData] = useState({
    hasHandicap: '',
    country: 'Australia',
    ageRange: '',
    physicalComfort: [] as string[],
  });

  const handleNext = () => {
    // Basic validation
    if (!profileData.hasHandicap || !profileData.ageRange) {
      Toast.show({
        type: ALERT_TYPE.DANGER,
        title: 'Error',
        textBody: 'Please complete all required fields',
      });
      return;
    }

    // Combine all form data and navigate to final step
    const completeFormData = {
      ...previousData,
      ...profileData,
    };

    navigation.navigate('SignUpComplete', { formData: completeFormData });
  };

  const handlePhysicalComfort = (option: string) => {
    setProfileData(prev => ({
      ...prev,
      physicalComfort: prev.physicalComfort.includes(option)
        ? prev.physicalComfort.filter(item => item !== option)
        : [...prev.physicalComfort, option],
    }));
  };

  return (
    <View className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" />

      {/* Header with Back Button */}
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
        <Text className="text-gray-700 font-semibold">Step 2 of 3</Text>
      </View>

      {/* Progress Bar */}
      <View className="mx-5 mb-6">
        <View className="h-1 bg-gray-200 rounded-full">
          <View
            className="h-1 bg-accent-blue rounded-full"
            style={{ width: '66.66%' }}
          />
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} className="flex-1 px-5">
        {/* Title */}
        <Text className="text-3xl font-bold text-gray-900 mb-2">
          Golf Profile
        </Text>
        <Text className="text-gray-600 mb-8">
          Do you currently have a golf handicap?
        </Text>

        {/* Golf Handicap Options */}
        <View className="flex-row mb-8">
          {['Yes', 'No', 'Not sure'].map(option => (
            <TouchableOpacity
              key={option}
              onPress={() =>
                setProfileData(prev => ({ ...prev, hasHandicap: option }))
              }
              className={`flex-1 h-12 rounded-xl border-2 items-center justify-center mr-2 ${
                profileData.hasHandicap === option
                  ? 'bg-accent-blue border-accent-blue'
                  : 'bg-gray-50 border-gray-200'
              }`}
            >
              <Text
                className={`font-semibold ${
                  profileData.hasHandicap === option
                    ? 'text-white'
                    : 'text-gray-700'
                }`}
              >
                {option}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Country */}
        <View className="mb-6">
          <Text className="text-gray-700 font-semibold mb-2">Country</Text>
          <TouchableOpacity className="flex-row items-center justify-between bg-gray-50 px-4 h-12 rounded-xl border border-gray-200">
            <View className="flex-row items-center">
              <Text className="text-2xl mr-2">🇦🇺</Text>
              <Text className="text-gray-900 font-medium">Australia</Text>
            </View>
            <ChevronDown color="#6b7280" size={20} />
          </TouchableOpacity>
        </View>

        {/* Age Range */}
        <View className="mb-6">
          <Text className="text-gray-700 font-semibold mb-2">
            Age range <Text className="text-gray-400">Optional</Text>
          </Text>
          <View className="flex-row">
            {['Under 35', '35-19', '50-59'].map(range => (
              <TouchableOpacity
                key={range}
                onPress={() =>
                  setProfileData(prev => ({ ...prev, ageRange: range }))
                }
                className={`flex-1 h-10 rounded-lg border items-center justify-center mr-2 ${
                  profileData.ageRange === range
                    ? 'bg-accent-blue border-accent-blue'
                    : 'bg-gray-50 border-gray-200'
                }`}
              >
                <Text
                  className={`text-sm font-medium ${
                    profileData.ageRange === range
                      ? 'text-white'
                      : 'text-gray-700'
                  }`}
                >
                  {range}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Physical Comfort */}
        <View className="mb-8">
          <Text className="text-gray-700 font-semibold mb-4">
            Physical comfort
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
              onPress={() => handlePhysicalComfort(option)}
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
        </View>

        {/* Next Button */}
        <TouchableOpacity
          onPress={handleNext}
          className="bg-accent-blue rounded-xl h-12 items-center justify-center mb-8"
          activeOpacity={0.8}
        >
          <Text className="text-white font-semibold text-base">Next</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default SignUpProfile;
