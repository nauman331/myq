import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
  StatusBar,
} from 'react-native';
import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react-native';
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
        title: 'Error',
        textBody: 'Please select your handicap status',
      });
      return;
    }
    if (profileData.hasHandicap === 'Yes' && !profileData.handicapIndex) {
      Toast.show({
        type: ALERT_TYPE.DANGER,
        title: 'Error',
        textBody: 'Please enter your Handicap Index',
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
      formData: {
        ...previousData,
        ...profileData,
        skillTier,
        coachingProfile,
      },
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
        <Text className="text-gray-700 font-semibold">Step 2 of 3</Text>
      </View>

      <View className="mx-5 mb-6">
        <View className="h-1 bg-gray-200 rounded-full">
          <View
            className="h-1 bg-accent-blue rounded-full"
            style={{ width: '66.66%' }}
          />
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} className="flex-1 px-5">
        <Text className="text-3xl font-bold text-gray-900 mb-6">
          Golf Profile
        </Text>

        {/* Handicap */}
        <Text className="text-gray-700 font-semibold mb-2">
          Do you have a handicap?
        </Text>
        <View className="flex-row mb-4">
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
              onChangeText={text =>
                setProfileData(prev => ({ ...prev, handicapIndex: text }))
              }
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
            setProfileData(prev => ({
              ...prev,
              country: country.cca2 as CountryCode,
            }))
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

        <TouchableOpacity
          onPress={handleNext}
          className="bg-accent-blue rounded-xl h-12 items-center justify-center mt-6 mb-8"
        >
          <Text className="text-white font-semibold text-base">Next</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default SignUpProfile;
