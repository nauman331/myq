import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  StatusBar,
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';
import { ChevronLeft, Mail, Lock, Eye, EyeOff } from 'lucide-react-native'; // Changed EyeClosed to EyeOff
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
        title: 'Input Missing',
        textBody: 'Please fill in your credentials to initialize login.',
      });
      return;
    }
    try {
      const response = await mutateAsync({ email, password });
      dispatch(login(response.token));
      Toast.show({
        type: ALERT_TYPE.SUCCESS,
        title: 'Auth Verified',
        textBody: 'Welcome back to the Neural Network.',
      });
    } catch (error: any) {
      Toast.show({
        type: ALERT_TYPE.DANGER,
        title: 'Auth Error',
        textBody: error.message || 'Verification failed.',
      });
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-[#F4F7FB]">
      <StatusBar barStyle="dark-content" />

      {/* Background Decor */}
      <View className="absolute -top-20 -right-20 w-64 h-64 bg-[#0066FF]/5 rounded-full blur-3xl" />

      {/* Header */}
      <View className="flex-row items-center px-6 py-4">
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
          className="bg-white p-2.5 rounded-full shadow-sm border border-[#E2E8F0]"
        >
          <ChevronLeft size={20} color="#0F172A" />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        className="flex-1 px-8 pt-4"
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        {/* Title Section */}
        <View className="mb-10">
          <Text className="text-[10px] font-black text-[#0066FF] uppercase tracking-[4px] mb-2">
            Identity Verification
          </Text>
          <Text className="text-4xl font-black text-[#0F172A] tracking-tighter">
            Welcome <Text className="text-[#0066FF]">Back.</Text>
          </Text>
          <Text className="text-[#64748B] text-sm mt-2 font-medium tracking-wide">
            Log in to access your swing telemetrics.
          </Text>
        </View>

        {/* Input Fields Container */}
        <View className="bg-white/60 p-6 rounded-[32px] border border-white shadow-sm mb-6">
          {/* Email Field */}
          <View className="mb-5">
            <Text className="text-[#94A3B8] text-[10px] font-black uppercase tracking-widest mb-2 ml-1">
              Network Email
            </Text>
            <View className="flex-row items-center bg-white rounded-2xl px-4 shadow-sm border border-[#E2E8F0] focus:border-[#0066FF]">
              <Mail size={18} color="#64748B" />
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="athlete@domain.com"
                placeholderTextColor="#CBD5E1"
                className="flex-1 text-[#0F172A] font-bold text-base ml-3 py-4"
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
          </View>

          {/* Password Field */}
          <View className="mb-4">
            <Text className="text-[#94A3B8] text-[10px] font-black uppercase tracking-widest mb-2 ml-1">
              Security Key
            </Text>
            <View className="flex-row items-center bg-white rounded-2xl px-4 shadow-sm border border-[#E2E8F0]">
              <Lock size={18} color="#64748B" />
              <TextInput
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={setPassword}
                placeholder="••••••••"
                placeholderTextColor="#CBD5E1"
                className="flex-1 text-[#0F172A] font-bold text-base ml-3 py-4"
                autoCapitalize="none"
              />
              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
                className="p-2"
              >
                {showPassword ? (
                  <Eye size={20} color="#0066FF" />
                ) : (
                  <EyeOff size={20} color="#94A3B8" />
                )}
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity
            onPress={() => navigation.navigate('ForgotPassword')}
            className="self-end py-2"
          >
            <Text className="text-[#0066FF] font-black text-[11px] uppercase tracking-wider">
              Recover Access?
            </Text>
          </TouchableOpacity>
        </View>

        {/* Action Button */}
        <TouchableOpacity
          onPress={Login}
          disabled={isPending}
          activeOpacity={0.9}
          className={`w-full py-5 rounded-[24px] items-center shadow-lg mb-8 ${
            isPending ? 'bg-[#0066FF]/70' : 'bg-[#0066FF] shadow-blue-500/40'
          }`}
        >
          {isPending ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="text-white text-lg font-black tracking-wide">
              Initialize Session
            </Text>
          )}
        </TouchableOpacity>

        {/* Footer Link */}
        <View className="flex-row justify-center items-center">
          <Text className="text-[#64748B] text-sm font-medium">
            New Athlete?{' '}
          </Text>
          <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
            <Text className="text-[#0066FF] font-black text-sm">
              Initialize Profile
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SignIn;
