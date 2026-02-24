import {
  View,
  Text,
  TouchableOpacity,
  StatusBar,
  Image,
  ScrollView,
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';
import React from 'react';
import {
  ChevronLeft,
  ShieldCheck,
  User,
  Mail,
  Award,
  Globe,
} from 'lucide-react-native';
import { useSubmit } from '../../apiHooks/useSubmit';
import { ALERT_TYPE, Toast } from 'react-native-alert-notification';

const SignUpComplete: React.FC<{ navigation: any; route: any }> = ({
  navigation,
  route,
}) => {
  const { formData } = route.params;
  const coachImage = formData.coachImage || null;
  const { mutateAsync, isPending } = useSubmit({
    endpoint: '/api/v1/auth/register',
  });

  const Register = async () => {
    try {
      const registrationData = {
        username: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        password: formData.password,
        selectedCoach: formData.selectedCoach,
        profile: {
          hasHandicap: formData.hasHandicap,
          handicapIndex: formData.handicapIndex || null,
          country: formData.country,
          ageRange: formData.ageRange,
          physicalComfort: formData.physicalComfort,
          skillTier: formData.skillTier,
          coachingProfile: formData.coachingProfile,
        },
      };
      await mutateAsync(registrationData);

      Toast.show({
        type: ALERT_TYPE.SUCCESS,
        title: 'Identity Secured',
        textBody: 'Your athlete profile has been initialized.',
      });

      navigation.navigate('VerifyOTP', { email: registrationData.email });
    } catch (error: any) {
      Toast.show({
        type: ALERT_TYPE.DANGER,
        title: 'Sync Failed',
        textBody: error.message || 'Registration sequence interrupted.',
      });
    }
  };

  const SummaryRow = ({ label, value, icon: Icon }: any) => (
    <View className="flex-row items-center justify-between py-3 border-b border-[#F1F5F9]">
      <View className="flex-row items-center">
        <Icon size={14} color="#94A3B8" />
        <Text className="text-[#64748B] text-xs font-bold ml-2 uppercase tracking-widest">
          {label}
        </Text>
      </View>
      <Text className="text-[#0F172A] font-black text-sm">
        {value || 'N/A'}
      </Text>
    </View>
  );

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
            Phase 03 / 03
          </Text>
          <Text className="text-[9px] text-[#94A3B8] font-bold uppercase tracking-widest">
            Final Sync
          </Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        className="flex-1 px-8 pt-4"
      >
        {/* Verification Icon & Header */}
        <View className="items-center mb-8">
          <View className="bg-white p-2 rounded-full shadow-xl shadow-blue-500/10 border border-[#F1F5F9] mb-4">
            <View className="bg-[#0066FF] w-20 h-20 rounded-full items-center justify-center">
              <ShieldCheck size={40} color="white" strokeWidth={2.5} />
            </View>
          </View>
          <Text className="text-3xl font-black text-[#0F172A] tracking-tighter text-center">
            Review <Text className="text-[#0066FF]">Telemetrics.</Text>
          </Text>
          <Text className="text-[#64748B] text-sm font-medium mt-2 text-center px-4 leading-5">
            Confirm your parameters below to finalize your AI coaching profile.
          </Text>
        </View>

        {/* Identity Card */}
        <View className="bg-white rounded-[32px] p-6 shadow-sm border border-[#F1F5F9] mb-6">
          <Text className="text-[#94A3B8] text-[10px] font-black uppercase tracking-[3px] mb-4">
            Athlete Identity
          </Text>

          <SummaryRow
            label="Full Name"
            value={`${formData.firstName} ${formData.lastName}`}
            icon={User}
          />
          <SummaryRow
            label="Network Email"
            value={formData.email}
            icon={Mail}
          />
          <SummaryRow
            label="Skill Tier"
            value={formData.skillTier}
            icon={Award}
          />
          <SummaryRow label="Location" value={formData.country} icon={Globe} />

          <View className="mt-4 flex-row items-center bg-[#F4F7FB] p-4 rounded-2xl border border-[#E2E8F0]">
            <View className="bg-[#0066FF] h-10 w-10 rounded-full items-center justify-center overflow-hidden">
              {coachImage ? (
                <Image
                  source={
                    typeof coachImage === 'string'
                      ? { uri: coachImage }
                      : coachImage
                  }
                  className="h-10 w-10"
                />
              ) : (
                <Text className="text-white font-black text-xs uppercase">
                  {formData.selectedCoach[0]}
                </Text>
              )}
            </View>
            <View className="ml-3">
              <Text className="text-[10px] font-black text-[#94A3B8] uppercase tracking-widest">
                Selected Coach
              </Text>
              <Text className="text-[#0F172A] font-bold capitalize">
                {formData.selectedCoach} Coach
              </Text>
            </View>
          </View>
        </View>

        {/* Biometrics Summary */}
        <View className="bg-white rounded-[32px] p-6 shadow-sm border border-[#F1F5F9] mb-10">
          <Text className="text-[#94A3B8] text-[10px] font-black uppercase tracking-[3px] mb-4">
            Biometrics
          </Text>
          <View className="flex-row flex-wrap gap-2">
            {formData.physicalComfort.length > 0 ? (
              formData.physicalComfort.map((comfort: string, index: number) => (
                <View
                  key={index}
                  className="bg-[#F1F5F9] px-3 py-1.5 rounded-full border border-[#E2E8F0]"
                >
                  <Text className="text-[#475569] text-[10px] font-bold">
                    {comfort}
                  </Text>
                </View>
              ))
            ) : (
              <Text className="text-[#94A3B8] text-xs">
                Standard physical baseline
              </Text>
            )}
          </View>
        </View>

        {/* Finalize Button */}
        <TouchableOpacity
          onPress={Register}
          disabled={isPending}
          activeOpacity={0.9}
          className={`bg-[#0066FF] py-5 rounded-[24px] items-center shadow-lg mb-10 ${
            isPending ? 'opacity-70 shadow-none' : 'shadow-blue-500/40'
          }`}
        >
          {isPending ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="text-white font-black text-lg tracking-wide uppercase">
              Finalize Sync
            </Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SignUpComplete;
