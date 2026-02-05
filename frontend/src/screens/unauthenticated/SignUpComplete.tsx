import { View, Text, TouchableOpacity, StatusBar } from 'react-native';
import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react-native';
import { useSubmit } from '../../apiHooks/useSubmit';
import { ALERT_TYPE, Toast } from 'react-native-alert-notification';

const SignUpComplete: React.FC<{ navigation: any; route: any }> = ({
  navigation,
  route,
}) => {
  const { formData } = route.params;
  const { mutateAsync, isPending } = useSubmit({
    endpoint: '/api/v1/auth/register',
  });

  const Register = async () => {
    try {
      // Transform the form data to match your API
      const registrationData = {
        username: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        phone: '', // Add phone if needed in previous steps
        password: formData.password,
        profile: {
          hasHandicap: formData.hasHandicap,
          country: formData.country,
          ageRange: formData.ageRange,
          physicalComfort: formData.physicalComfort,
        },
      };

      await mutateAsync(registrationData);
      Toast.show({
        type: ALERT_TYPE.SUCCESS,
        title: 'Success',
        textBody: 'Account created successfully! Please verify your email.',
      });
      navigation.navigate('VerifyOTP', { email: formData.email });
    } catch (error: any) {
      Toast.show({
        type: ALERT_TYPE.DANGER,
        title: 'Error',
        textBody: error.message || 'Registration failed',
      });
    }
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
        <Text className="text-gray-700 font-semibold">Step 3 of 3</Text>
      </View>

      {/* Progress Bar */}
      <View className="mx-5 mb-6">
        <View className="h-1 bg-gray-200 rounded-full">
          <View
            className="h-1 bg-accent-blue rounded-full"
            style={{ width: '100%' }}
          />
        </View>
      </View>

      <View className="flex-1 px-5 justify-center">
        {/* Completion Message */}
        <View className="items-center mb-8">
          <View className="bg-accent-blue rounded-full h-20 w-20 items-center justify-center mb-6">
            <Text className="text-white text-3xl">✓</Text>
          </View>

          <Text className="text-3xl font-bold text-gray-900 mb-4 text-center">
            Almost Done!
          </Text>

          <Text className="text-gray-600 text-center mb-2">
            Welcome to MyQ Golf Academy, {formData.firstName}!
          </Text>

          <Text className="text-gray-600 text-center">
            Complete your registration to start your golf journey.
          </Text>
        </View>

        {/* Summary */}
        <View className="bg-gray-50 rounded-xl p-4 mb-8">
          <Text className="font-semibold text-gray-900 mb-3">
            Registration Summary:
          </Text>
          <Text className="text-gray-600 mb-1">
            Name: {formData.firstName} {formData.lastName}
          </Text>
          <Text className="text-gray-600 mb-1">Email: {formData.email}</Text>
          <Text className="text-gray-600 mb-1">
            Golf Handicap: {formData.hasHandicap}
          </Text>
          <Text className="text-gray-600">Country: {formData.country}</Text>
        </View>

        {/* Create Account Button */}
        <TouchableOpacity
          onPress={Register}
          disabled={isPending}
          className={`rounded-xl h-12 items-center justify-center mb-6 ${
            isPending ? 'bg-blue-900' : 'bg-accent-blue'
          }`}
          activeOpacity={0.8}
        >
          <Text className="text-white font-semibold text-base">
            {isPending ? 'Creating Account...' : 'Create Account'}
          </Text>
        </TouchableOpacity>

        {/* Sign In Link */}
        <View className="flex-row justify-center">
          <Text className="text-gray-600">Already have an account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('SignIn')}>
            <Text className="text-accent-blue font-semibold">Log In</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default SignUpComplete;
