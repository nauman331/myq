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
import {
  ChevronLeft,
  Mail,
  Lock,
  Eye,
  EyeOff,
  RefreshCw,
} from 'lucide-react-native';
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
        title: 'Input Required',
        textBody: 'Please enter your network email.',
      });
      return;
    }
    try {
      await sendOTP({ email });
      setStep(2);
      setTimer(120);
      setCanResend(false);
      Toast.show({
        type: ALERT_TYPE.SUCCESS,
        title: 'Code Transmitted',
        textBody: 'Verification key sent to your email.',
      });
    } catch (error: any) {
      Toast.show({
        type: ALERT_TYPE.DANGER,
        title: 'Transmission Error',
        textBody: error.message || 'Failed to send code.',
      });
    }
  };

  const handleVerifyOTP = async () => {
    if (!otp || otp.length !== 6) {
      Toast.show({
        type: ALERT_TYPE.WARNING,
        title: 'Invalid Key',
        textBody: 'Please enter the 6-digit code.',
      });
      return;
    }
    try {
      await verifyOTP({ email, otp });
      setStep(3);
      Toast.show({
        type: ALERT_TYPE.SUCCESS,
        title: 'Access Granted',
        textBody: 'Identity verified. Set your new key.',
      });
    } catch (error: any) {
      Toast.show({
        type: ALERT_TYPE.DANGER,
        title: 'Verification Failed',
        textBody: error.message || 'Invalid code provided.',
      });
    }
  };

  // --- RESTORED & ENHANCED RESET HANDLER ---
  const handleResetPassword = async () => {
    if (!newPassword || !confirmPassword) {
      Toast.show({
        type: ALERT_TYPE.WARNING,
        title: 'Input Missing',
        textBody: 'Please fill in all security fields.',
      });
      return;
    }
    if (newPassword !== confirmPassword) {
      Toast.show({
        type: ALERT_TYPE.WARNING,
        title: 'Mismatch',
        textBody: 'Security keys do not match.',
      });
      return;
    }
    if (newPassword.length < 6) {
      Toast.show({
        type: ALERT_TYPE.WARNING,
        title: 'Weak Key',
        textBody: 'Security key must be at least 6 characters.',
      });
      return;
    }

    try {
      await resetPassword({ email, otp, password: newPassword });
      Toast.show({
        type: ALERT_TYPE.SUCCESS,
        title: 'Update Complete',
        textBody: 'Your security key has been successfully recalibrated.',
      });
      navigation.navigate('SignIn');
    } catch (error: any) {
      Toast.show({
        type: ALERT_TYPE.DANGER,
        title: 'Update Failed',
        textBody: error.message || 'Failed to reset password.',
      });
    }
  };

  const handleResendOTP = async () => {
    if (!canResend) return;
    try {
      await sendOTP({ email });
      setTimer(120);
      setCanResend(false);
      setOtp('');
      Toast.show({
        type: ALERT_TYPE.SUCCESS,
        title: 'Key Regenerated',
        textBody: 'A new verification code has been dispatched.',
      });
    } catch (error: any) {
      Toast.show({
        type: ALERT_TYPE.DANGER,
        title: 'Error',
        textBody: error.message,
      });
    }
  };

  const getHeaderContent = () => {
    switch (step) {
      case 1:
        return {
          tag: 'Phase 01',
          title: 'Reset Access',
          subtitle: 'Enter your email to receive a secure code.',
        };
      case 2:
        return {
          tag: 'Phase 02',
          title: 'Verify Identity',
          subtitle: `Enter the 6-digit key sent to ${email}`,
        };
      case 3:
        return {
          tag: 'Phase 03',
          title: 'New Security Key',
          subtitle: 'Set a high-strength password for your account.',
        };
      default:
        return { tag: '', title: '', subtitle: '' };
    }
  };

  const headerContent = getHeaderContent();

  return (
    <SafeAreaView className="flex-1 bg-[#F4F7FB]">
      <StatusBar barStyle="dark-content" />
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
        <View className="mb-10">
          <Text className="text-[10px] font-black text-[#0066FF] uppercase tracking-[4px] mb-2">
            {headerContent.tag}
          </Text>
          <Text className="text-4xl font-black text-[#0F172A] tracking-tighter">
            {headerContent.title}
          </Text>
          <Text className="text-[#64748B] text-sm mt-2 font-medium tracking-wide">
            {headerContent.subtitle}
          </Text>
        </View>

        {step === 1 && (
          <View className="bg-white/60 p-6 rounded-[32px] border border-white shadow-sm mb-6">
            <View className="mb-6">
              <Text className="text-[#94A3B8] text-[10px] font-black uppercase tracking-widest mb-2 ml-1">
                Network Email
              </Text>
              <View className="flex-row items-center bg-white rounded-2xl px-4 shadow-sm border border-[#E2E8F0]">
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
            <TouchableOpacity
              onPress={handleSendOTP}
              disabled={isSendingOTP}
              className="bg-[#0066FF] py-5 rounded-[24px] items-center shadow-lg shadow-blue-500/30"
            >
              {isSendingOTP ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text className="text-white font-black text-lg tracking-wide">
                  Transmit Code
                </Text>
              )}
            </TouchableOpacity>
          </View>
        )}

        {step === 2 && (
          <View className="bg-white/60 p-6 rounded-[32px] border border-white shadow-sm mb-6">
            <View className="mb-8">
              <Text className="text-[#94A3B8] text-[10px] font-black uppercase tracking-widest mb-4 text-center">
                Verification Key
              </Text>
              <View className="bg-white h-20 rounded-2xl shadow-sm border-2 border-[#0066FF] items-center justify-center">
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
            </View>
            <TouchableOpacity
              onPress={handleVerifyOTP}
              disabled={isVerifyingOTP}
              className="bg-[#0066FF] py-5 rounded-[24px] items-center shadow-lg shadow-blue-500/30 mb-6"
            >
              {isVerifyingOTP ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text className="text-white font-black text-lg tracking-wide">
                  Verify Session
                </Text>
              )}
            </TouchableOpacity>
            <View className="items-center">
              {!canResend ? (
                <View className="bg-[#F1F5F9] px-4 py-2 rounded-full">
                  <Text className="text-[#64748B] text-[11px] font-bold">
                    Resend available in{' '}
                    <Text className="text-[#0066FF]">{formatTime(timer)}</Text>
                  </Text>
                </View>
              ) : (
                <TouchableOpacity
                  onPress={handleResendOTP}
                  className="flex-row items-center"
                >
                  <RefreshCw size={14} color="#0066FF" />
                  <Text className="text-[#0066FF] font-black text-[11px] uppercase tracking-widest ml-2">
                    Request New Code
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        )}

        {step === 3 && (
          <View className="bg-white/60 p-6 rounded-[32px] border border-white shadow-sm mb-6">
            <View className="mb-5">
              <Text className="text-[#94A3B8] text-[10px] font-black uppercase tracking-widest mb-2 ml-1">
                New Security Key
              </Text>
              <View className="flex-row items-center bg-white rounded-2xl px-4 shadow-sm border border-[#E2E8F0]">
                <Lock size={18} color="#64748B" />
                <TextInput
                  secureTextEntry={!showPassword}
                  value={newPassword}
                  onChangeText={setNewPassword}
                  placeholder="Min. 6 characters"
                  className="flex-1 text-[#0F172A] font-bold text-base ml-3 py-4"
                />
                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <Eye size={20} color="#0066FF" />
                  ) : (
                    <EyeOff size={20} color="#94A3B8" />
                  )}
                </TouchableOpacity>
              </View>
            </View>
            <View className="mb-6">
              <Text className="text-[#94A3B8] text-[10px] font-black uppercase tracking-widest mb-2 ml-1">
                Confirm Security Key
              </Text>
              <View className="flex-row items-center bg-white rounded-2xl px-4 shadow-sm border border-[#E2E8F0]">
                <Lock size={18} color="#64748B" />
                <TextInput
                  secureTextEntry={!showConfirmPassword}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  placeholder="Repeat new password"
                  className="flex-1 text-[#0F172A] font-bold text-base ml-3 py-4"
                />
                <TouchableOpacity
                  onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? (
                    <Eye size={20} color="#0066FF" />
                  ) : (
                    <EyeOff size={20} color="#94A3B8" />
                  )}
                </TouchableOpacity>
              </View>
            </View>
            <TouchableOpacity
              onPress={handleResetPassword}
              disabled={isResettingPassword}
              className="bg-[#0066FF] py-5 rounded-[24px] items-center shadow-lg shadow-blue-500/30"
            >
              {isResettingPassword ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text className="text-white font-black text-lg tracking-wide">
                  Finalize Reset
                </Text>
              )}
            </TouchableOpacity>
          </View>
        )}

        <View className="flex-row justify-center items-center mb-10">
          <Text className="text-[#64748B] text-sm font-medium">
            Remembered?{' '}
          </Text>
          <TouchableOpacity onPress={() => navigation.navigate('SignIn')}>
            <Text className="text-[#0066FF] font-black text-sm">
              Return to Login
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ForgotPassword;
