import React, { useState, useEffect } from 'react';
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
import { ChevronLeft, Mail, RefreshCw, ShieldCheck } from 'lucide-react-native';
import { useSubmit } from '../../apiHooks/useSubmit';
import { ALERT_TYPE, Toast } from 'react-native-alert-notification';

const VerifyOTP: React.FC<{ navigation: any; route: any }> = ({
  navigation,
  route,
}) => {
  const { email } = route.params;

  const { mutateAsync: verifyOTP, isPending: isVerifying } = useSubmit({
    endpoint: '/api/v1/auth/verify-email',
  });

  const { mutateAsync: resendOTP, isPending: isResending } = useSubmit({
    endpoint: '/api/v1/auth/resend-verification-email',
  });

  const [otp, setOtp] = useState<string>('');
  const [timer, setTimer] = useState<number>(120);
  const [canResend, setCanResend] = useState<boolean>(false);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer(prev => prev - 1);
      }, 1000);
    } else {
      setCanResend(true);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleVerifyOTP = async () => {
    if (!otp || otp.length !== 6) {
      Toast.show({
        type: ALERT_TYPE.WARNING,
        title: 'Security Alert',
        textBody: 'Please enter the complete 6-digit verification key.',
      });
      return;
    }

    try {
      await verifyOTP({ email, otp });
      Toast.show({
        type: ALERT_TYPE.SUCCESS,
        title: 'Identity Secured',
        textBody: 'Email verification complete. Access granted.',
      });
      navigation.navigate('SignIn');
    } catch (error: any) {
      Toast.show({
        type: ALERT_TYPE.DANGER,
        title: 'Verification Error',
        textBody: error.message || 'The provided code is invalid or expired.',
      });
    }
  };

  const handleResendOTP = async () => {
    if (!canResend) return;
    try {
      await resendOTP({ email });
      Toast.show({
        type: ALERT_TYPE.SUCCESS,
        title: 'Code Dispatched',
        textBody: 'A new verification key has been sent to your inbox.',
      });
      setTimer(120);
      setCanResend(false);
      setOtp('');
    } catch (error: any) {
      Toast.show({
        type: ALERT_TYPE.DANGER,
        title: 'Network Error',
        textBody: 'Failed to resend code. Please check your connection.',
      });
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-[#F4F7FB]">
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View className="flex-row items-center px-6 py-4">
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          className="bg-white p-2.5 rounded-full shadow-sm border border-[#E2E8F0]"
        >
          <ChevronLeft size={20} color="#0F172A" />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        className="flex-1 px-8 pt-4"
      >
        {/* Title Section */}
        <View className="mb-10">
          <Text className="text-[10px] font-black text-[#0066FF] uppercase tracking-[4px] mb-2">
            Identity Sync
          </Text>
          <Text className="text-4xl font-black text-[#0F172A] tracking-tighter">
            Verify <Text className="text-[#0066FF]">Email.</Text>
          </Text>
          <Text className="text-[#64748B] text-sm mt-2 font-medium tracking-wide leading-6">
            We've transmitted a 6-digit security key to your registered network.
          </Text>
        </View>

        {/* Email Info Card */}
        <View className="bg-white rounded-[32px] p-6 shadow-sm border border-[#F1F5F9] mb-8 relative overflow-hidden">
          <View className="absolute -top-6 -right-6 w-20 h-20 bg-[#0066FF]/5 rounded-full" />
          <View className="flex-row items-center mb-2">
            <Mail size={16} color="#0066FF" />
            <Text className="text-[#94A3B8] text-[10px] font-black uppercase tracking-widest ml-2">
              Destination Node
            </Text>
          </View>
          <Text className="text-[#0F172A] font-bold text-base ml-6">
            {email}
          </Text>
        </View>

        {/* Verification Input Area */}
        <View className="bg-white/60 p-6 rounded-[32px] border border-white shadow-sm mb-6">
          <Text className="text-[#94A3B8] text-[10px] font-black uppercase tracking-widest mb-4 text-center">
            Verification Key
          </Text>
          <View className="bg-white h-20 rounded-2xl shadow-sm border-2 border-[#0066FF] items-center justify-center mb-6">
            <TextInput
              value={otp}
              onChangeText={setOtp}
              placeholder="000000"
              placeholderTextColor="#E2E8F0"
              keyboardType="number-pad"
              maxLength={6}
              className="w-full text-center font-black text-[#0066FF] text-4xl tracking-[12px]"
            />
          </View>

          <TouchableOpacity
            onPress={handleVerifyOTP}
            disabled={isVerifying}
            activeOpacity={0.9}
            className={`w-full py-5 rounded-[24px] items-center shadow-lg mb-6 ${
              isVerifying
                ? 'bg-[#0066FF]/70'
                : 'bg-[#0066FF] shadow-blue-500/30'
            }`}
          >
            {isVerifying ? (
              <ActivityIndicator color="white" />
            ) : (
              <View className="flex-row items-center">
                <ShieldCheck size={20} color="white" />
                <Text className="text-white font-black ml-2 tracking-wide text-lg">
                  Verify Session
                </Text>
              </View>
            )}
          </TouchableOpacity>

          {/* Timer / Resend Section */}
          <View className="items-center">
            {!canResend ? (
              <View className="bg-[#F1F5F9] px-4 py-2 rounded-full border border-[#E2E8F0]">
                <Text className="text-[#64748B] text-[11px] font-bold">
                  Resend key available in{' '}
                  <Text className="text-[#0066FF]">{formatTime(timer)}</Text>
                </Text>
              </View>
            ) : (
              <TouchableOpacity
                onPress={handleResendOTP}
                disabled={isResending}
                className="flex-row items-center py-2"
              >
                <RefreshCw size={14} color="#0066FF" />
                <Text className="text-[#0066FF] font-black text-[11px] uppercase tracking-widest ml-2">
                  Request New Key
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Footer Link */}
        <View className="flex-row justify-center items-center mb-10">
          <Text className="text-[#64748B] text-sm font-medium">
            Wrong email?{' '}
          </Text>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text className="text-[#0066FF] font-black text-sm">
              Update Telemetrics
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default VerifyOTP;
