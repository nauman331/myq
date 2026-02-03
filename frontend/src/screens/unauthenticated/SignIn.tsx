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
    <View className="flex-1 bg-accent-blue">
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
          <View className="bg-bg-primary rounded-full h-28 w-28 p-0.5 shadow-lg flex items-center justify-center mb-4">
            <Text className="text-4xl font-bold text-accent-blue">MyQ</Text>
            <Text className="text-xs mt-1 text-accent-blue font-bold">
              Golf Academy
            </Text>
          </View>
          <Text className="text-3xl font-bold text-bg-primary mb-2">
            Welcome Back
          </Text>
          <Text className="text-lg text-sky-200">
            Log in to continue your golf journey
          </Text>
        </View>
      </View>

      {/* Content Card */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        className="flex-1 bg-bg-primary rounded-t-[32px] px-6 pt-8"
      >
        <View className="mt-4">
          <Text className="font-semibold text-gray-700 mb-2">Email</Text>
          <View className="flex-row items-center bg-gray-50 px-4 h-14 rounded-2xl border border-gray-200">
            <Mail color="#6b7280" size={20} />
            <TextInput
              keyboardType="email-address"
              value={email}
              onChangeText={text => setEmail(text)}
              placeholder="Enter your email"
              placeholderTextColor="#9ca3af"
              className="flex-1 h-full px-3 text-gray-900 font-medium"
            />
          </View>
        </View>

        <View className="mt-4">
          <Text className="font-semibold text-gray-700 mb-2">Password</Text>
          <View className="flex-row items-center bg-gray-50 px-4 h-14 rounded-2xl border border-gray-200">
            <Lock color="#6b7280" size={20} />
            <TextInput
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={text => setPassword(text)}
              placeholder="Enter your password"
              placeholderTextColor="#9ca3af"
              className="flex-1 h-full px-3 text-gray-900 font-medium"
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
          className="mt-4 self-end"
        >
          <Text className="text-accent-blue font-semibold">
            Forgot Password?
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={Login}
          disabled={isPending}
          className={`mt-6 rounded-2xl h-14 items-center justify-center shadow-md ${isPending ? 'bg-blue-900' : 'bg-accent-blue'}`}
          activeOpacity={0.8}
        >
          <Text className="text-white font-bold text-lg">
            {isPending ? 'Logging in...' : 'Log In'}
          </Text>
        </TouchableOpacity>

        <View className="flex-row items-center my-6">
          <View className="flex-1 h-[1px] bg-gray-300" />
          <Text className="text-gray-500 font-medium mx-4">OR</Text>
          <View className="flex-1 h-[1px] bg-gray-300" />
        </View>

        <View className="flex-row justify-center mb-8">
          <Text className="text-gray-600 font-medium">
            Don't have an account?{' '}
          </Text>
          <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
            <Text className="text-accent-blue font-bold">Sign Up</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default SignIn;
