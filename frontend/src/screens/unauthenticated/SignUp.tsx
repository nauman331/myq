import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  StatusBar,
} from 'react-native';
import React, { useState } from 'react';
import { ArrowLeft, Eye, EyeClosed } from 'lucide-react-native';
import { ALERT_TYPE, Toast } from 'react-native-alert-notification';

const SignUp: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    // Basic validation
    if (
      !formData.firstName ||
      !formData.lastName ||
      !formData.email ||
      !formData.password
    ) {
      Toast.show({
        type: ALERT_TYPE.DANGER,
        title: 'Error',
        textBody: 'Please fill in all fields',
      });
      return;
    }

    if (formData.password.length < 8) {
      Toast.show({
        type: ALERT_TYPE.DANGER,
        title: 'Error',
        textBody: 'Password must be at least 8 characters',
      });
      return;
    }

    // Navigate to next step with form data
    navigation.navigate('SignUpProfile', { formData });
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
        <Text className="text-gray-700 font-semibold">Step 1 of 3</Text>
      </View>

      {/* Progress Bar */}
      <View className="mx-5 mb-6">
        <View className="h-1 bg-gray-200 rounded-full">
          <View
            className="h-1 bg-accent-blue rounded-full"
            style={{ width: '33.33%' }}
          />
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} className="flex-1 px-5">
        {/* Title */}
        <Text className="text-3xl font-bold text-gray-900 mb-8">
          Create Account
        </Text>

        {/* First Name */}
        <View className="mb-5">
          <Text className="text-gray-700 font-semibold mb-2">First Name</Text>
          <TextInput
            value={formData.firstName}
            onChangeText={text => handleInputChange('firstName', text)}
            placeholder="Enter your first name"
            placeholderTextColor="#9ca3af"
            className="bg-gray-50 px-4 h-12 rounded-xl border border-gray-200 text-gray-900"
          />
        </View>

        {/* Last Name */}
        <View className="mb-5">
          <Text className="text-gray-700 font-semibold mb-2">Last Name</Text>
          <TextInput
            value={formData.lastName}
            onChangeText={text => handleInputChange('lastName', text)}
            placeholder="Enter your last name"
            placeholderTextColor="#9ca3af"
            className="bg-gray-50 px-4 h-12 rounded-xl border border-gray-200 text-gray-900"
          />
        </View>

        {/* Email */}
        <View className="mb-5">
          <Text className="text-gray-700 font-semibold mb-2">Email</Text>
          <TextInput
            value={formData.email}
            onChangeText={text => handleInputChange('email', text)}
            placeholder="Enter your email"
            placeholderTextColor="#9ca3af"
            className="bg-gray-50 px-4 h-12 rounded-xl border border-gray-200 text-gray-900"
            keyboardType="email-address"
          />
        </View>

        {/* Password */}
        <View className="mb-6">
          <Text className="text-gray-700 font-semibold mb-2">Password</Text>
          <View className="flex-row items-center bg-gray-50 px-4 h-12 rounded-xl border border-gray-200">
            <TextInput
              secureTextEntry={!showPassword}
              value={formData.password}
              onChangeText={text => handleInputChange('password', text)}
              placeholder="At least 8 characters"
              placeholderTextColor="#9ca3af"
              className="flex-1 text-gray-900"
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              {showPassword ? (
                <Eye color="#6b7280" size={20} />
              ) : (
                <EyeClosed color="#6b7280" size={20} />
              )}
            </TouchableOpacity>
          </View>
        </View>

        {/* Next Button */}
        <TouchableOpacity
          onPress={handleNext}
          className="bg-accent-blue rounded-xl h-12 items-center justify-center mb-6"
          activeOpacity={0.8}
        >
          <Text className="text-white font-semibold text-base">Next</Text>
        </TouchableOpacity>

        {/* Sign In Link */}
        <View className="flex-row justify-center mb-8">
          <Text className="text-gray-600">Already have an account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('SignIn')}>
            <Text className="text-accent-blue font-semibold">Log In</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default SignUp;
