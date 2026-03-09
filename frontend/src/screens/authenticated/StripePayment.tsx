import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  ScrollView,
  SafeAreaView,
  StatusBar,
} from 'react-native';
// Commented out Stripe hook since we are bypassing the backend for now
// import { useStripe } from '@stripe/stripe-react-native';

// Define the available subscription plans
const SUBSCRIPTION_PLANS = [
  {
    id: 'pack_10',
    name: 'Swing Tune-Up',
    description: '10 AI Swing Analyses',
    features: ['Standard AI feedback', 'Swing path tracing'],
    price: 9.99,
    stripeAmount: 999,
  },
  {
    id: 'premium_monthly',
    name: 'Premium AI Coach',
    description: 'Unlimited AI + Drills',
    features: [
      'Unlimited swing analysis',
      'Personalized drills',
      'Real-time voice coach',
    ],
    price: 29.99,
    stripeAmount: 2999,
    isRecommended: true,
  },
  {
    id: 'elite_annual',
    name: 'Elite Tour Package',
    description: 'Premium + Human Pro Review',
    features: [
      'All Premium features',
      '1-on-1 monthly pro review',
      'Priority processing queue',
    ],
    price: 99.99,
    stripeAmount: 9999,
  },
];

const MyQUpgradeScreen: React.FC<{ navigation?: any }> = ({ navigation }) => {
  // const { initPaymentSheet, presentPaymentSheet } = useStripe();

  // Set loading to false and isReady to true so the button is immediately clickable
  const [loading, setLoading] = useState(false);
  const [isReady, setIsReady] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState(SUBSCRIPTION_PLANS[1]);

  /* --- BACKEND LOGIC COMMENTED OUT FOR NOW ---
  
  useEffect(() => {
    initializePaymentSheet(selectedPlan);
  }, [selectedPlan]);

  const fetchPaymentSheetParams = async (
    plan: (typeof SUBSCRIPTION_PLANS)[0],
  ) => {
    try {
      const response = await fetch(
        'https://your-backend.com/api/payment-sheet',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            planId: plan.id,
            amount: plan.stripeAmount,
          }),
        },
      );

      if (!response.ok) throw new Error('Network response was not ok');
      return await response.json();
    } catch (error) {
      console.error('Error fetching payment params:', error);
      Alert.alert(
        'Connection Error',
        'Failed to connect to the AI neural network.',
      );
      return null;
    }
  };

  const initializePaymentSheet = async (
    plan: (typeof SUBSCRIPTION_PLANS)[0],
  ) => {
    setIsReady(false);
    setLoading(true);
    const params = await fetchPaymentSheetParams(plan);

    if (!params) {
      setLoading(false);
      return;
    }

    const { paymentIntent, customerSessionClientSecret, customer } = params;

    const { error } = await initPaymentSheet({
      merchantDisplayName: 'MyQ AI Golf',
      customerId: customer,
      customerSessionClientSecret: customerSessionClientSecret,
      paymentIntentClientSecret: paymentIntent,
      appearance: {
        colors: {
          primary: '#2563EB',
          background: '#F4F6FA',
          componentBackground: '#FFFFFF',
          componentText: '#1F2937',
          secondaryText: '#6B7280',
        },
        shapes: {
          borderRadius: 16,
        },
      },
    });

    if (!error) {
      setIsReady(true);
    } else {
      Alert.alert('Initialization Error', error.message);
    }

    setLoading(false);
  };
  ------------------------------------------- */

  const handlePayment = async () => {
    /* --- STRIPE PAYMENT PRESENTATION COMMENTED OUT ---
    const { error } = await presentPaymentSheet();

    if (error) {
      if (error.code !== 'Canceled') {
        Alert.alert('Processing Failed', error.message);
      }
    } else {
      Alert.alert(
        'AI Calibrated',
        `Welcome to ${selectedPlan.name}! Your swing analysis engine is ready.`,
      );
    }
    -------------------------------------------------- */

    // Simulated Success & Navigation
    Alert.alert(
      'Payment Bypassed',
      `Simulated successful upgrade to ${selectedPlan.name}.`,
      [
        {
          text: 'Continue',
          onPress: () => {
            // Replace 'NextScreenName' with the actual route you want to go to
            navigation?.navigate('SpeakScreen');
            // navigation?.navigate('Result', {
            //   result:
            //     'A highly realistic, professional golf coach standing on a lush, sunny golf course. He is holding a golf club and looking directly at the camera, gesturing warmly as if teaching a lesson. He is wearing a high-quality athletic polo shirt and a classic golf cap. The word "myq" is clearly written as a logo on both the front of his cap and the left breast of his polo shirt. Bright, natural daylight, 4k resolution, cinematic focus',
            // });
          },
        },
      ],
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-[#F4F7FB]">
      <StatusBar barStyle="dark-content" backgroundColor="#F4F7FB" />

      {/* Precision Header */}
      <View className="flex-row items-center justify-between px-6 py-4 border-b border-[#E2E8F0]">
        <View className="flex-row items-center">
          <TouchableOpacity
            onPress={() => navigation?.goBack()}
            className="p-2 -ml-2 rounded-full active:bg-[#E2E8F0]"
          >
            <Text className="text-2xl text-[#0066FF] font-light">⟨</Text>
          </TouchableOpacity>
          <Text className="text-sm font-bold text-[#0F172A] ml-2 uppercase tracking-[2px]">
            Neural Upgrade
          </Text>
        </View>
        {/* "System Online" indicator */}
        <View className="flex-row items-center bg-white px-3 py-1.5 rounded-full shadow-sm shadow-blue-100">
          <View className="w-2 h-2 rounded-full bg-[#0066FF] shadow-[0_0_8px_rgba(0,102,255,0.6)] mr-2 animate-pulse" />
          <Text className="text-[10px] text-[#0066FF] font-bold tracking-widest uppercase">
            MyQ AI V2.4
          </Text>
        </View>
      </View>

      <ScrollView
        className="flex-1 px-6 pt-8 pb-32"
        showsVerticalScrollIndicator={false}
      >
        <View className="mb-10">
          <Text className="text-4xl font-black text-[#0F172A] mb-3 tracking-tight">
            Unlock <Text className="text-[#0066FF]">AI Mastery.</Text>
          </Text>
          <Text className="text-sm text-[#64748B] leading-6 tracking-wide">
            Select a processing tier to calibrate your swing mechanics with
            high-fidelity neural analysis.
          </Text>
        </View>

        {/* Plan Selection Cards */}
        {SUBSCRIPTION_PLANS.map(plan => {
          const isSelected = selectedPlan.id === plan.id;
          return (
            <TouchableOpacity
              key={plan.id}
              activeOpacity={0.9}
              onPress={() => setSelectedPlan(plan)}
              className={`mb-6 p-6 rounded-3xl border-2 transition-all duration-300 relative overflow-hidden ${
                isSelected
                  ? 'border-[#0066FF] bg-white shadow-[0_8px_30px_rgba(0,102,255,0.12)] scale-[1.02]'
                  : 'border-transparent bg-white shadow-[0_4px_20px_rgba(15,23,42,0.04)]'
              }`}
            >
              {isSelected && (
                <View className="absolute top-0 right-0 bottom-0 left-0 bg-[#0066FF]/5" />
              )}

              {plan.isRecommended && (
                <View className="absolute top-0 right-0 bg-[#0066FF] px-4 py-1.5 rounded-bl-xl rounded-tr-xl">
                  <Text className="text-white text-[10px] font-black tracking-widest uppercase">
                    ⚡ Neural Match
                  </Text>
                </View>
              )}

              <View className="flex-row justify-between items-end mb-2 mt-2">
                <Text
                  className={`text-xl font-bold tracking-wide ${
                    isSelected ? 'text-[#0F172A]' : 'text-[#475569]'
                  }`}
                >
                  {plan.name}
                </Text>
                <Text
                  className={`text-2xl font-black ${
                    isSelected ? 'text-[#0066FF]' : 'text-[#0F172A]'
                  }`}
                >
                  €{plan.price}
                </Text>
              </View>

              <Text className="text-[#94A3B8] text-xs font-bold mb-6 uppercase tracking-wider">
                {plan.description}
              </Text>

              {/* Feature List */}
              <View className="space-y-4">
                {plan.features.map((feature, index) => (
                  <View key={index} className="flex-row items-center">
                    <View
                      className={`w-6 h-6 rounded-full items-center justify-center mr-3 ${
                        isSelected ? 'bg-[#0066FF]/10' : 'bg-[#F1F5F9]'
                      }`}
                    >
                      <Text
                        className={`text-[12px] ${
                          isSelected ? 'text-[#0066FF]' : 'text-[#94A3B8]'
                        }`}
                      >
                        ✦
                      </Text>
                    </View>
                    <Text
                      className={`text-sm font-medium ${isSelected ? 'text-[#334155]' : 'text-[#64748B]'}`}
                    >
                      {feature}
                    </Text>
                  </View>
                ))}
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Floating Bottom Action Bar */}
      <View className="absolute bottom-0 left-0 right-0 px-6 py-8 bg-white/95 border-t border-[#F1F5F9] shadow-[0_-10px_40px_rgba(15,23,42,0.05)]">
        {loading ? (
          <ActivityIndicator size="large" color="#0066FF" />
        ) : (
          <TouchableOpacity
            className={`w-full py-4 rounded-2xl items-center flex-row justify-center shadow-lg ${
              isReady
                ? 'bg-[#0066FF] shadow-[#0066FF]/30'
                : 'bg-[#E2E8F0] shadow-transparent'
            }`}
            onPress={handlePayment}
            disabled={!isReady}
          >
            <Text
              className={`text-lg font-black tracking-[1px] ${
                isReady ? 'text-white' : 'text-[#94A3B8]'
              }`}
            >
              Initialize Engine • €{selectedPlan.price}
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
};

export default MyQUpgradeScreen;
