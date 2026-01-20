import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Image,
  StatusBar,
} from 'react-native';
import React, { useState } from 'react';
import { ArrowLeft, Mail, Lock, Eye, User, Phone } from 'lucide-react-native';
import LogoImage from '../../assets/logo.png';
import { useSubmit } from '../../apiHooks/useSubmit';
import { ALERT_TYPE, Toast } from 'react-native-alert-notification';

const SignUp: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { mutateAsync, isPending } = useSubmit({
    endpoint: 'register',
  });

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    phone: '',
    password: '',
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const Register = async () => {
    try {
      await mutateAsync(formData);
      Toast.show({
        type: ALERT_TYPE.SUCCESS,
        title: 'Success',
        textBody: 'OTP sent to your email. Please verify.',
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
    <View className="flex-1 bg-blue-950">
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <View className="px-6 pt-12 pb-6">
        <TouchableOpacity
          className="bg-white/20 h-12 w-12 rounded-full items-center justify-center mb-6"
          onPress={() => navigation.goBack()}
        >
          <ArrowLeft color="#FFFFFF" />
        </TouchableOpacity>

        <View className="items-center">
          <View className="bg-white rounded-full h-24 w-24 p-1 shadow-lg mb-4">
            <Image
              className="h-full w-full rounded-full"
              source={LogoImage}
              alt="MYQ Logo"
            />
          </View>
          <Text className="text-3xl font-bold text-white mb-2">
            Create Account
          </Text>
          <Text className="text-lg text-sky-200">
            Join MyQ Golf community today
          </Text>
        </View>
      </View>

      {/* Content Card */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        className="flex-1 bg-white rounded-t-[32px] px-6 pt-8"
      >
        <View className="mt-4">
          <Text className="font-semibold text-gray-700 mb-2">Username</Text>
          <View className="flex-row items-center bg-gray-50 px-4 h-14 rounded-2xl border border-gray-200">
            <User color="#6b7280" size={20} />
            <TextInput
              value={formData.username}
              onChangeText={text => handleInputChange('username', text)}
              placeholder="Enter your username"
              placeholderTextColor="#9ca3af"
              className="flex-1 h-full px-3 text-gray-900 font-medium"
            />
          </View>
        </View>

        <View className="mt-4">
          <Text className="font-semibold text-gray-700 mb-2">Email</Text>
          <View className="flex-row items-center bg-gray-50 px-4 h-14 rounded-2xl border border-gray-200">
            <Mail color="#6b7280" size={20} />
            <TextInput
              value={formData.email}
              onChangeText={text => handleInputChange('email', text)}
              placeholder="Enter your email"
              placeholderTextColor="#9ca3af"
              className="flex-1 h-full px-3 text-gray-900 font-medium"
              keyboardType="email-address"
            />
          </View>
        </View>

        <View className="mt-4">
          <Text className="font-semibold text-gray-700 mb-2">Phone</Text>
          <View className="flex-row items-center bg-gray-50 px-4 h-14 rounded-2xl border border-gray-200">
            <Phone color="#6b7280" size={20} />
            <TextInput
              value={formData.phone}
              onChangeText={text => handleInputChange('phone', text)}
              placeholder="Enter your phone number"
              placeholderTextColor="#9ca3af"
              className="flex-1 h-full px-3 text-gray-900 font-medium"
              keyboardType="phone-pad"
            />
          </View>
        </View>

        <View className="mt-4">
          <Text className="font-semibold text-gray-700 mb-2">Password</Text>
          <View className="flex-row items-center bg-gray-50 px-4 h-14 rounded-2xl border border-gray-200">
            <Lock color="#6b7280" size={20} />
            <TextInput
              value={formData.password}
              onChangeText={text => handleInputChange('password', text)}
              placeholder="Enter your password"
              placeholderTextColor="#9ca3af"
              className="flex-1 h-full px-3 text-gray-900 font-medium"
              secureTextEntry
            />
            <Eye color="#6b7280" size={20} />
          </View>
        </View>

        <TouchableOpacity
          onPress={Register}
          disabled={isPending}
          className={`mt-6 rounded-2xl h-14 items-center justify-center shadow-md ${isPending ? 'bg-blue-900' : 'bg-blue-950'}`}
          activeOpacity={0.8}
        >
          <Text className="text-white font-bold text-lg">
            {isPending ? 'Creating Account...' : 'Sign Up'}
          </Text>
        </TouchableOpacity>

        <View className="flex-row items-center my-6">
          <View className="flex-1 h-[1px] bg-gray-300" />
          <Text className="text-gray-500 font-medium mx-4">OR</Text>
          <View className="flex-1 h-[1px] bg-gray-300" />
        </View>

        <View className="flex-row justify-center mb-8">
          <Text className="text-gray-600 font-medium">
            Already have an account?{' '}
          </Text>
          <TouchableOpacity onPress={() => navigation.navigate('SignIn')}>
            <Text className="text-blue-950 font-bold">Log In</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default SignUp;
