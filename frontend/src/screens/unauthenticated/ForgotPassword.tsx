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
import { ArrowLeft, Mail, Lock, Eye, EyeClosed } from 'lucide-react-native';
import { useSubmit } from '../../apiHooks/useSubmit';
import { ALERT_TYPE, Toast } from 'react-native-alert-notification';

const ForgotPassword: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { mutateAsync: sendOTP, isPending: isSendingOTP } = useSubmit({
    endpoint: '/api/v1/auth/resend-verification-email',
  });

  const { mutateAsync: verifyOTP, isPending: isVerifyingOTP } = useSubmit({
    endpoint: '/api/v1/auth/verify-email',
  });

  const { mutateAsync: resetPassword, isPending: isResettingPassword } =
    useSubmit({
      endpoint: '/api/v1/auth/reset-password',
    });

  const [step, setStep] = useState<number>(1);
  const [email, setEmail] = useState<string>('');
  const [otp, setOtp] = useState<string>('');
  const [newPassword, setNewPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState<boolean>(false);
  const [timer, setTimer] = useState<number>(120);
  const [canResend, setCanResend] = useState<boolean>(false);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (step === 2 && timer > 0) {
      interval = setInterval(() => {
        setTimer(prev => prev - 1);
      }, 1000);
    } else if (timer === 0) {
      setCanResend(true);
    }
    return () => clearInterval(interval);
  }, [timer, step]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSendOTP = async () => {
    if (!email) {
      Toast.show({
        type: ALERT_TYPE.WARNING,
        title: 'Invalid Input',
        textBody: 'Please enter your email address',
      });
      return;
    }

    try {
      await sendOTP({ email });
      Toast.show({
        type: ALERT_TYPE.SUCCESS,
        title: 'Success',
        textBody: 'OTP has been sent to your email',
      });
      setStep(2);
      setTimer(120);
      setCanResend(false);
    } catch (error: any) {
      Toast.show({
        type: ALERT_TYPE.DANGER,
        title: 'Error',
        textBody: error.message || 'Failed to send OTP',
      });
    }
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
        textBody: 'OTP verified successfully',
      });
      setStep(3);
    } catch (error: any) {
      Toast.show({
        type: ALERT_TYPE.DANGER,
        title: 'Error',
        textBody: error.message || 'OTP verification failed',
      });
    }
  };

  const handleResetPassword = async () => {
    if (!newPassword || !confirmPassword) {
      Toast.show({
        type: ALERT_TYPE.WARNING,
        title: 'Invalid Input',
        textBody: 'Please fill in all fields',
      });
      return;
    }
    if (newPassword !== confirmPassword) {
      Toast.show({
        type: ALERT_TYPE.WARNING,
        title: 'Password Mismatch',
        textBody: 'Passwords do not match',
      });
      return;
    }
    if (newPassword.length < 6) {
      Toast.show({
        type: ALERT_TYPE.WARNING,
        title: 'Weak Password',
        textBody: 'Password must be at least 6 characters',
      });
      return;
    }

    try {
      await resetPassword({ email, otp, password: newPassword });
      Toast.show({
        type: ALERT_TYPE.SUCCESS,
        title: 'Success',
        textBody: 'Password has been reset successfully',
      });
      navigation.navigate('SignIn');
    } catch (error: any) {
      Toast.show({
        type: ALERT_TYPE.DANGER,
        title: 'Error',
        textBody: error.message || 'Failed to reset password',
      });
    }
  };

  const handleResendOTP = async () => {
    if (!canResend) return;

    try {
      await sendOTP({ email });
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

  const getHeaderContent = () => {
    switch (step) {
      case 1:
        return {
          title: 'Reset Password',
          subtitle: 'Enter your email to receive a verification code',
        };
      case 2:
        return {
          title: 'Enter Code',
          subtitle: 'Verify your identity with the code sent',
        };
      case 3:
        return {
          title: 'New Password',
          subtitle: 'Create a strong password for your account',
        };
    }
  };

  const headerContent = getHeaderContent();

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
            {headerContent?.title}
          </Text>
          <Text className="text-lg text-sky-200 text-center px-4">
            {headerContent?.subtitle}
          </Text>
        </View>
      </View>

      {/* Content Card */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        className="flex-1 bg-bg-primary rounded-t-[32px] px-6 pt-8"
      >
        {/* Step 1: Email Input */}
        {step === 1 && (
          <>
            <View className="mt-4">
              <Text className="font-semibold text-gray-700 mb-2">
                Email Address
              </Text>
              <View className="flex-row items-center bg-gray-50 px-4 h-14 rounded-2xl border border-gray-200">
                <Mail color="#6b7280" size={20} />
                <TextInput
                  value={email}
                  onChangeText={text => setEmail(text)}
                  placeholder="Enter your email"
                  placeholderTextColor="#9ca3af"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  className="flex-1 h-full px-3 text-gray-900 font-medium"
                />
              </View>
            </View>

            <TouchableOpacity
              onPress={handleSendOTP}
              disabled={isSendingOTP}
              className={`mt-6 rounded-2xl h-14 items-center justify-center shadow-md ${isSendingOTP ? 'bg-blue-900' : 'bg-accent-blue'}`}
              activeOpacity={0.8}
            >
              <Text className="text-bg-primary font-bold text-lg">
                {isSendingOTP ? 'Sending...' : 'Send Verification Code'}
              </Text>
            </TouchableOpacity>
          </>
        )}

        {/* Step 2: OTP Input */}
        {step === 2 && (
          <>
            <View className="bg-blue-50 p-4 rounded-2xl mb-6">
              <Text className="text-accent-blue font-semibold text-center mb-2">
                📧 Code Sent
              </Text>
              <Text className="text-gray-600 text-center text-sm">
                Check {email} for your verification code
              </Text>
            </View>

            <View className="mt-4">
              <Text className="font-semibold text-gray-700 mb-2">
                Verification Code
              </Text>
              <View className="bg-gray-50 px-4 h-16 rounded-2xl border-2 border-accent-blue items-center justify-center">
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

            <TouchableOpacity
              onPress={handleVerifyOTP}
              disabled={isVerifyingOTP}
              className={`mt-6 rounded-2xl h-14 items-center justify-center shadow-md ${isVerifyingOTP ? 'bg-blue-900' : 'bg-accent-blue'}`}
              activeOpacity={0.8}
            >
              <Text className="text-bg-primary font-bold text-lg">
                {isVerifyingOTP ? 'Verifying...' : 'Verify Code'}
              </Text>
            </TouchableOpacity>

            <View className="mt-6 items-center">
              {!canResend ? (
                <View className="bg-gray-100 px-6 py-3 rounded-full">
                  <Text className="text-gray-600 font-medium">
                    Resend code in{' '}
                    <Text className="text-accent-blue font-bold">
                      {formatTime(timer)}
                    </Text>
                  </Text>
                </View>
              ) : (
                <TouchableOpacity
                  onPress={handleResendOTP}
                  disabled={isSendingOTP}
                  className="bg-blue-50 px-6 py-3 rounded-full"
                  activeOpacity={0.8}
                >
                  <Text className="text-accent-blue font-bold">
                    {isSendingOTP ? 'Sending...' : '🔄 Resend Code'}
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          </>
        )}

        {/* Step 3: New Password Input */}
        {step === 3 && (
          <>
            <View className="mt-4">
              <Text className="font-semibold text-gray-700 mb-2">
                New Password
              </Text>
              <View className="flex-row items-center bg-gray-50 px-4 h-14 rounded-2xl border border-gray-200">
                <Lock color="#6b7280" size={20} />
                <TextInput
                  secureTextEntry={!showPassword}
                  value={newPassword}
                  onChangeText={text => setNewPassword(text)}
                  placeholder="Enter new password"
                  placeholderTextColor="#9ca3af"
                  className="flex-1 h-full px-3 text-gray-900 font-medium"
                />
                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <Eye color="#6b7280" size={20} />
                  ) : (
                    <EyeClosed color="#6b7280" size={20} />
                  )}
                </TouchableOpacity>
              </View>
            </View>

            <View className="mt-4">
              <Text className="font-semibold text-gray-700 mb-2">
                Confirm Password
              </Text>
              <View className="flex-row items-center bg-gray-50 px-4 h-14 rounded-2xl border border-gray-200">
                <Lock color="#6b7280" size={20} />
                <TextInput
                  secureTextEntry={!showConfirmPassword}
                  value={confirmPassword}
                  onChangeText={text => setConfirmPassword(text)}
                  placeholder="Confirm new password"
                  placeholderTextColor="#9ca3af"
                  className="flex-1 h-full px-3 text-gray-900 font-medium"
                />
                <TouchableOpacity
                  onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? (
                    <Eye color="#6b7280" size={20} />
                  ) : (
                    <EyeClosed color="#6b7280" size={20} />
                  )}
                </TouchableOpacity>
              </View>
            </View>

            <View className="bg-blue-50 p-3 rounded-2xl mt-4">
              <Text className="text-accent-blue font-medium text-sm text-center">
                🔒 Password must be at least 6 characters
              </Text>
            </View>

            <TouchableOpacity
              onPress={handleResetPassword}
              disabled={isResettingPassword}
              className={`mt-6 rounded-2xl h-14 items-center justify-center shadow-md ${isResettingPassword ? 'bg-blue-900' : 'bg-accent-blue'}`}
              activeOpacity={0.8}
            >
              <Text className="text-bg-primary font-bold text-lg">
                {isResettingPassword ? 'Resetting...' : 'Reset Password'}
              </Text>
            </TouchableOpacity>
          </>
        )}

        <View className="flex-row justify-center mt-8 mb-8">
          <Text className="text-gray-600 font-medium">
            Remember your password?{' '}
          </Text>
          <TouchableOpacity onPress={() => navigation.navigate('SignIn')}>
            <Text className="text-accent-blue font-bold">Sign In</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default ForgotPassword;
