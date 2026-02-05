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
import { ArrowLeft, Mail, Lock, Eye, EyeClosed } from 'lucide-react-native';
import { useDispatch } from 'react-redux';
import { login } from '../../store/slices/authSlice';
import { useSubmit } from '../../apiHooks/useSubmit';
import { ALERT_TYPE, Toast } from 'react-native-alert-notification';

const SignIn: React.FC<{ navigation: any }> = ({ navigation }) => {
  const dispatch = useDispatch();
  const { mutateAsync, isPending } = useSubmit({
    endpoint: '/api/v1/auth/login',
  });

  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);

  const Login = async () => {
    if (!email || !password) {
      Toast.show({
        type: ALERT_TYPE.DANGER,
        title: 'Error',
        textBody: 'Please fill in all fields',
      });
      return;
    }
    try {
      const response = await mutateAsync({ email, password });
      dispatch(login(response.token));
      Toast.show({
        type: ALERT_TYPE.SUCCESS,
        title: 'Success',
        textBody: 'Logged in successfully',
      });
    } catch (error: any) {
      Toast.show({
        type: ALERT_TYPE.DANGER,
        title: 'Error',
        textBody: error.message || 'Login failed',
      });
    }
  };

  return (
    <View className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" />

      {/* Header with Back Button */}
      <View className="flex-row items-center px-5 pt-14 pb-4">
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          className="flex-row items-center"
        >
          <ArrowLeft color="#1E40AF" size={24} />
          <Text className="text-accent-blue font-semibold text-base ml-2">
            Back
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} className="flex-1 px-5">
        {/* Title */}
        <Text className="text-3xl font-bold text-gray-900 mb-2">
          Welcome Back
        </Text>
        <Text className="text-gray-600 mb-8">
          Log in to continue your golf journey
        </Text>
        {/* Email */}
        <View className="mb-5">
          <Text className="text-gray-700 font-semibold mb-2">Email</Text>
          <TextInput
            value={email}
            onChangeText={text => setEmail(text)}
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
              value={password}
              onChangeText={text => setPassword(text)}
              placeholder="Enter your password"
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

        <TouchableOpacity
          onPress={() => navigation.navigate('ForgotPassword')}
          className="self-end mb-6"
        >
          <Text className="text-accent-blue font-semibold">
            Forgot Password?
          </Text>
        </TouchableOpacity>

        {/* Login Button */}
        <TouchableOpacity
          onPress={Login}
          disabled={isPending}
          className={`bg-accent-blue rounded-xl h-12 items-center justify-center mb-6 ${
            isPending ? 'bg-blue-900' : 'bg-accent-blue'
          }`}
          activeOpacity={0.8}
        >
          <Text className="text-white font-semibold text-base">
            {isPending ? 'Logging in...' : 'Log In'}
          </Text>
        </TouchableOpacity>

        {/* Sign Up Link */}
        <View className="flex-row justify-center mb-8">
          <Text className="text-gray-600">Don't have an account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
            <Text className="text-accent-blue font-semibold">Sign Up</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default SignIn;
