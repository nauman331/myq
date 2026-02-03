import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Image,
  StatusBar,
} from 'react-native';
import React, { useState, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react-native';
import LogoImage from '../../assets/logo.png';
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
  const [timer, setTimer] = useState<number>(120); // 2 minutes in seconds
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
        title: 'Invalid OTP',
        textBody: 'Please enter a valid 6-digit OTP',
      });
      return;
    }

    try {
      await verifyOTP({ email, otp });
      Toast.show({
        type: ALERT_TYPE.SUCCESS,
        title: 'Success',
        textBody: 'Email verified successfully',
      });
      navigation.navigate('SignIn');
    } catch (error: any) {
      Toast.show({
        type: ALERT_TYPE.DANGER,
        title: 'Error',
        textBody: error.message || 'OTP verification failed',
      });
    }
  };

  const handleResendOTP = async () => {
    if (!canResend) return;

    try {
      await resendOTP({ email });
      Toast.show({
        type: ALERT_TYPE.SUCCESS,
        title: 'Success',
        textBody: 'OTP has been resent to your email',
      });
      setTimer(120);
      setCanResend(false);
      setOtp('');
    } catch (error: any) {
      Toast.show({
        type: ALERT_TYPE.DANGER,
        title: 'Error',
        textBody: error.message || 'Failed to resend OTP',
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
          <View className="bg-bg-primary rounded-full h-28 w-28 p-0.5 shadow-lg flex items-center justify-center mb-4">
            <Text className="text-4xl font-bold text-accent-blue">MyQ</Text>
            <Text className="text-xs mt-1 text-accent-blue font-bold">
              Golf Academy
            </Text>
          </View>
          <Text className="text-3xl font-bold text-bg-primary  mb-2">
            Verify Email
          </Text>
          <Text className="text-lg text-sky-200 text-center px-4">
            Enter the code sent to your email
          </Text>
        </View>
      </View>

      {/* Content Card */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        className="flex-1 bg-bg-primary rounded-t-[32px] px-6 pt-8"
      >
        <View className="bg-blue-50 p-4 rounded-2xl mb-6">
          <Text className="text-blue-950 font-semibold text-center mb-2">
            📧 Check Your Email
          </Text>
          <Text className="text-gray-600 text-center text-sm">
            We've sent a 6-digit verification code to {email}
          </Text>
        </View>

        <View className="mt-4">
          <Text className="font-semibold text-gray-700 mb-2">
            Verification Code
          </Text>
          <View className="bg-gray-50 px-4 h-16 rounded-2xl border-2 border-blue-950 items-center justify-center">
            <TextInput
              value={otp}
              onChangeText={text => setOtp(text)}
              placeholder="• • • • • •"
              placeholderTextColor="#9ca3af"
              keyboardType="number-pad"
              maxLength={6}
              className="w-full text-center font-bold text-blue-950 text-2xl tracking-[8px]"
            />
          </View>
        </View>

        <TouchableOpacity
          onPress={handleVerifyOTP}
          disabled={isVerifying}
          className={`mt-6 rounded-2xl h-14 items-center justify-center shadow-md ${isVerifying ? 'bg-blue-900' : 'bg-blue-950'}`}
          activeOpacity={0.8}
        >
          <Text className="text-bg-primary font-bold text-lg">
            {isVerifying ? 'Verifying...' : 'Verify Code'}
          </Text>
        </TouchableOpacity>

        <View className="mt-6 items-center">
          {!canResend ? (
            <View className="bg-gray-100 px-6 py-3 rounded-full">
              <Text className="text-gray-600 font-medium">
                Resend code in{' '}
                <Text className="text-blue-950 font-bold">
                  {formatTime(timer)}
                </Text>
              </Text>
            </View>
          ) : (
            <TouchableOpacity
              onPress={handleResendOTP}
              disabled={isResending}
              className="bg-blue-50 px-6 py-3 rounded-full"
              activeOpacity={0.8}
            >
              <Text className="text-blue-950 font-bold">
                {isResending ? 'Sending...' : '🔄 Resend Code'}
              </Text>
            </TouchableOpacity>
          )}
        </View>

        <View className="flex-row justify-center mt-8 mb-8">
          <Text className="text-gray-600 font-medium">Wrong email? </Text>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text className="text-blue-950 font-bold">Go Back</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default VerifyOTP;
