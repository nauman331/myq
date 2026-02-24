import { View, Text, TouchableOpacity, StatusBar, Image } from 'react-native';
import React from 'react';
import { ArrowLeft } from 'lucide-react-native';
import { useSubmit } from '../../apiHooks/useSubmit';
import { ALERT_TYPE, Toast } from 'react-native-alert-notification';

const SignUpComplete: React.FC<{ navigation: any; route: any }> = ({
  navigation,
  route,
}) => {
  const { formData } = route.params;
  const coachImage = formData.coachImage || null;
  const { mutateAsync, isPending } = useSubmit({
    endpoint: '/api/v1/auth/register',
  });

  const Register = async () => {
    try {
      const registrationData = {
        username: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        password: formData.password,
        selectedCoach: formData.selectedCoach,
        coachImage: formData.coachImage,
        profile: {
          hasHandicap: formData.hasHandicap,
          handicapIndex: formData.handicapIndex || null,
          country: formData.country,
          ageRange: formData.ageRange,
          physicalComfort: formData.physicalComfort,
          skillTier: formData.skillTier,
          coachingProfile: formData.coachingProfile,
        },
      };

      await mutateAsync(registrationData);

      Toast.show({
        type: ALERT_TYPE.SUCCESS,
        title: 'Success',
        textBody: 'Account created successfully!',
      });

      navigation.navigate('VerifyOTP', { email: registrationData.email });
    } catch (error: any) {
      Toast.show({
        type: ALERT_TYPE.DANGER,
        title: 'Error',
        textBody: error.message || 'Registration failed',
      });
    }
  };

  return (
    <View className="flex-1 bg-white px-5">
      <StatusBar barStyle="dark-content" />
      <View className="flex-row items-center justify-between pt-14 pb-4">
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          className="flex-row items-center"
        >
          <ArrowLeft color="#1E40AF" size={24} />
          <Text className="text-accent-blue font-semibold text-base ml-2">
            Back
          </Text>
        </TouchableOpacity>
        <Text className="text-gray-700 font-semibold">Step 3 of 3</Text>
      </View>

      <View className="mb-6">
        <View className="h-1 bg-gray-200 rounded-full">
          <View
            className="h-1 bg-accent-blue rounded-full"
            style={{ width: '100%' }}
          />
        </View>
      </View>

      <View className="flex-1 justify-center">
        <View className="items-center mb-8">
          {coachImage ? (
            <View className="rounded-full h-20 w-20 items-center justify-center mb-6 overflow-hidden bg-accent-blue">
              <Image
                source={
                  typeof coachImage === 'string'
                    ? { uri: coachImage }
                    : coachImage
                }
                className="h-20 w-20"
                style={{ resizeMode: 'cover' }}
              />
            </View>
          ) : (
            <View className="bg-accent-blue rounded-full h-20 w-20 items-center justify-center mb-6">
              <Text className="text-white text-3xl">✓</Text>
            </View>
          )}
          <Text className="text-3xl font-bold text-gray-900 mb-2 text-center">
            Confirm Details!
          </Text>
          <Text className="text-gray-600 text-center">
            Welcome {formData.firstName}! Here's your profile summary:
          </Text>
          {formData.selectedCoach && (
            <Text className="text-gray-700 text-center mt-2">
              Selected Coach:{' '}
              {formData.selectedCoach === 'male'
                ? 'Male Coach'
                : 'Female Coach'}
            </Text>
          )}
        </View>

        <View className="bg-gray-50 rounded-xl p-4 mb-8">
          <Text className="font-semibold text-gray-900 mb-3">
            Profile Summary:
          </Text>
          <Text className="text-gray-600 mb-1">
            Name: {formData.firstName} {formData.lastName}
          </Text>
          <Text className="text-gray-600 mb-1">Email: {formData.email}</Text>
          <Text className="text-gray-600 mb-1">
            Handicap: {formData.hasHandicap}
          </Text>
          {formData.hasHandicap === 'Yes' && (
            <Text className="text-gray-600 mb-1">
              Handicap Index: {formData.handicapIndex}
            </Text>
          )}
          <Text className="text-gray-600 mb-1">
            Country: {formData.country}
          </Text>
          <Text className="text-gray-600 mb-1">
            Age Range: {formData.ageRange || 'N/A'}
          </Text>
          <Text className="text-gray-600 mb-1">
            Physical Comforts: {formData.physicalComfort.join(', ') || 'N/A'}
          </Text>
          <Text className="text-gray-600 mb-1">
            Skill Tier: {formData.skillTier}
          </Text>
          <Text className="text-gray-600 mb-1">
            Coaching Profile: {formData.coachingProfile}
          </Text>
        </View>

        <TouchableOpacity
          onPress={Register}
          disabled={isPending}
          className={`rounded-xl h-12 items-center justify-center mb-6 ${isPending ? 'bg-blue-900' : 'bg-accent-blue'}`}
        >
          <Text className="text-white font-semibold text-base">
            {isPending ? 'Creating Account...' : 'Create Account'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default SignUpComplete;
