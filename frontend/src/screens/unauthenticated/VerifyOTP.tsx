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
          Verify Email
        </Text>
        <Text className="text-gray-600 mb-8">
          Enter the code sent to your email
        </Text>
        <View className="bg-gray-50 rounded-xl p-4 mb-6">
          <Text className="font-semibold text-gray-900 mb-2 text-center">
            📧 Check Your Email
          </Text>
          <Text className="text-gray-600 text-center text-sm">
            We've sent a 6-digit verification code to {email}
          </Text>
        </View>

        {/* Verification Code */}
        <View className="mb-6">
          <Text className="text-gray-700 font-semibold mb-2">
            Verification Code
          </Text>
          <View className="bg-gray-50 px-4 h-16 rounded-xl border-2 border-accent-blue items-center justify-center">
            <TextInput
              value={otp}
              onChangeText={text => setOtp(text)}
              placeholder="• • • • • •"
              placeholderTextColor="#9ca3af"
              keyboardType="number-pad"
              maxLength={6}
              className="w-full text-center font-bold text-accent-blue text-2xl tracking-[8px]"
            />
          </View>
        </View>

        {/* Verify Button */}
        <TouchableOpacity
          onPress={handleVerifyOTP}
          disabled={isVerifying}
          className={`bg-accent-blue rounded-xl h-12 items-center justify-center mb-6 ${
            isVerifying ? 'bg-blue-900' : 'bg-accent-blue'
          }`}
          activeOpacity={0.8}
        >
          <Text className="text-white font-semibold text-base">
            {isVerifying ? 'Verifying...' : 'Verify Code'}
          </Text>
        </TouchableOpacity>

        <View className="items-center mb-6">
          {!canResend ? (
            <View className="bg-gray-100 px-6 py-3 rounded-xl">
              <Text className="text-gray-600">
                Resend code in{' '}
                <Text className="text-accent-blue font-semibold">
                  {formatTime(timer)}
                </Text>
              </Text>
            </View>
          ) : (
            <TouchableOpacity
              onPress={handleResendOTP}
              disabled={isResending}
              className="bg-gray-50 px-6 py-3 rounded-xl border border-gray-200"
              activeOpacity={0.8}
            >
              <Text className="text-accent-blue font-semibold">
                {isResending ? 'Sending...' : '🔄 Resend Code'}
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Back Link */}
        <View className="flex-row justify-center mb-8">
          <Text className="text-gray-600">Wrong email? </Text>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text className="text-accent-blue font-semibold">Go Back</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default VerifyOTP;
