import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import {
  ChevronLeft,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
} from 'lucide-react-native';
import { ALERT_TYPE, Toast } from 'react-native-alert-notification';

const SignUp: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
  });

  const handleInputChange = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (
      !formData.firstName ||
      !formData.lastName ||
      !formData.email ||
      !formData.password
    ) {
      Toast.show({
        type: ALERT_TYPE.DANGER,
        title: 'Input Required',
        textBody: 'Please provide all athlete details to proceed.',
      });
      return;
    }
    if (formData.password.length < 8) {
      Toast.show({
        type: ALERT_TYPE.DANGER,
        title: 'Security Alert',
        textBody: 'Security Key must be at least 8 characters.',
      });
      return;
    }
    navigation.navigate('SignUpProfile', { formData });
  };

  return (
    <SafeAreaView className="flex-1 bg-[#F4F7FB]">
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View className="flex-row items-center justify-between px-6 py-4">
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          className="bg-white p-2.5 rounded-full shadow-sm border border-[#E2E8F0]"
        >
          <ChevronLeft size={20} color="#0F172A" />
        </TouchableOpacity>
        <View className="items-end">
          <Text className="text-[10px] font-black text-[#0066FF] uppercase tracking-widest">
            Phase 01 / 03
          </Text>
          <Text className="text-[9px] text-[#94A3B8] font-bold uppercase tracking-widest">
            Identity Sync
          </Text>
        </View>
      </View>

      {/* Premium Progress Bar */}
      <View className="px-6 mb-8">
        <View className="h-1.5 bg-[#E2E8F0] rounded-full overflow-hidden">
          <View
            className="h-full bg-[#0066FF] rounded-full"
            style={{ width: '33.33%' }}
          />
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} className="flex-1 px-8">
        <Text className="text-4xl font-black text-[#0F172A] tracking-tighter mb-2">
          Create <Text className="text-[#0066FF]">Account.</Text>
        </Text>
        <Text className="text-[#64748B] text-sm font-medium mb-10 tracking-wide">
          Initialize your athletic profile on the network.
        </Text>

        {/* Form Container */}
        <View className="bg-white/60 p-6 rounded-[32px] border border-white shadow-sm mb-6">
          {/* First & Last Name Row */}
          <View className="flex-row justify-between mb-5">
            <View className="w-[48%]">
              <Text className="text-[#94A3B8] text-[10px] font-black uppercase tracking-widest mb-2 ml-1">
                First Name
              </Text>
              <View className="bg-white rounded-2xl px-4 border border-[#E2E8F0]">
                <TextInput
                  value={formData.firstName}
                  onChangeText={text => handleInputChange('firstName', text)}
                  placeholder="John"
                  placeholderTextColor="#CBD5E1"
                  className="text-[#0F172A] font-bold py-3.5"
                />
              </View>
            </View>
            <View className="w-[48%]">
              <Text className="text-[#94A3B8] text-[10px] font-black uppercase tracking-widest mb-2 ml-1">
                Last Name
              </Text>
              <View className="bg-white rounded-2xl px-4 border border-[#E2E8F0]">
                <TextInput
                  value={formData.lastName}
                  onChangeText={text => handleInputChange('lastName', text)}
                  placeholder="Doe"
                  placeholderTextColor="#CBD5E1"
                  className="text-[#0F172A] font-bold py-3.5"
                />
              </View>
            </View>
          </View>

          {/* Email Field */}
          <View className="mb-5">
            <Text className="text-[#94A3B8] text-[10px] font-black uppercase tracking-widest mb-2 ml-1">
              Network Email
            </Text>
            <View className="flex-row items-center bg-white rounded-2xl px-4 border border-[#E2E8F0]">
              <Mail size={16} color="#64748B" />
              <TextInput
                value={formData.email}
                onChangeText={text => handleInputChange('email', text)}
                placeholder="athlete@domain.com"
                placeholderTextColor="#CBD5E1"
                className="flex-1 text-[#0F172A] font-bold ml-3 py-3.5"
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
          </View>

          {/* Password Field */}
          <View className="mb-2">
            <Text className="text-[#94A3B8] text-[10px] font-black uppercase tracking-widest mb-2 ml-1">
              Security Key
            </Text>
            <View className="flex-row items-center bg-white rounded-2xl px-4 border border-[#E2E8F0]">
              <Lock size={16} color="#64748B" />
              <TextInput
                secureTextEntry={!showPassword}
                value={formData.password}
                onChangeText={text => handleInputChange('password', text)}
                placeholder="Min. 8 characters"
                placeholderTextColor="#CBD5E1"
                className="flex-1 text-[#0F172A] font-bold ml-3 py-3.5"
                autoCapitalize="none"
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                {showPassword ? (
                  <Eye size={20} color="#0066FF" />
                ) : (
                  <EyeOff size={20} color="#94A3B8" />
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Action Button */}
        <TouchableOpacity
          onPress={handleNext}
          activeOpacity={0.9}
          className="bg-[#0066FF] py-5 rounded-[24px] items-center shadow-lg shadow-blue-500/40 mb-8"
        >
          <Text className="text-white font-black text-lg tracking-wide uppercase">
            Initialize Profile
          </Text>
        </TouchableOpacity>

        {/* Bottom Link */}
        <View className="flex-row justify-center items-center mb-10">
          <Text className="text-[#64748B] text-sm font-medium">
            Already registered?{' '}
          </Text>
          <TouchableOpacity onPress={() => navigation.navigate('SignIn')}>
            <Text className="text-[#0066FF] font-black text-sm underline">
              Log In
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SignUp;
