import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { useStripe } from '@stripe/stripe-react-native';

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
    isRecommended: true, // Added for UI emphasis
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
  const { initPaymentSheet, presentPaymentSheet } = useStripe();
  const [loading, setLoading] = useState(true);
  const [isReady, setIsReady] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(SUBSCRIPTION_PLANS[1]);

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
          primary: '#2563EB', // accent-blue
          background: '#F4F6FA', // bg-primary
          componentBackground: '#FFFFFF',
          componentText: '#1F2937', // text-primary
          secondaryText: '#6B7280', // text-secondary
        },
        shapes: {
          borderRadius: 16, // Sleeker, modern corners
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

  const handlePayment = async () => {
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
  };

  return (
    <SafeAreaView className="flex-1 bg-bg-primary">
      {/* Header */}
      <View className="flex-row items-center px-5 py-4 bg-bg-primary">
        <TouchableOpacity
          onPress={() => navigation?.goBack()}
          className="p-2 -ml-2 rounded-full active:bg-white/50"
        >
          <Text className="text-2xl text-text-primary font-bold">←</Text>
        </TouchableOpacity>
        <Text className="text-lg font-bold text-text-primary ml-4 uppercase tracking-wider">
          Neural Upgrade
        </Text>
      </View>

      <ScrollView
        className="flex-1 px-5 pt-4 pb-24"
        showsVerticalScrollIndicator={false}
      >
        <View className="mb-8">
          <Text className="text-4xl font-extrabold text-text-primary mb-2 tracking-tight">
            Unlock AI Mastery.
          </Text>
          <Text className="text-base text-text-secondary">
            Select a processing tier to analyze your swing mechanics with
            high-fidelity AI.
          </Text>
        </View>

        {/* Plan Selection Cards */}
        {SUBSCRIPTION_PLANS.map(plan => {
          const isSelected = selectedPlan.id === plan.id;
          return (
            <TouchableOpacity
              key={plan.id}
              activeOpacity={0.8}
              onPress={() => setSelectedPlan(plan)}
              className={`mb-5 p-6 rounded-3xl border-2 relative overflow-hidden ${
                isSelected
                  ? 'border-accent-blue bg-white shadow-lg shadow-accent-blue/20'
                  : 'border-transparent bg-white shadow-sm'
              }`}
            >
              {/* Highlight background glow for selected state */}
              {isSelected && (
                <View className="absolute top-0 right-0 bottom-0 left-0 bg-accent-blue/5" />
              )}

              {/* AI Recommended Badge */}
              {plan.isRecommended && (
                <View className="absolute top-0 right-0 bg-accent-blue px-3 py-1 rounded-bl-xl rounded-tr-xl">
                  <Text className="text-white text-xs font-bold tracking-wider">
                    ✨ AI RECOMMENDED
                  </Text>
                </View>
              )}

              <View className="flex-row justify-between items-center mb-1 mt-2">
                <Text
                  className={`text-xl font-bold ${isSelected ? 'text-accent-blue' : 'text-text-primary'}`}
                >
                  {plan.name}
                </Text>
                <Text
                  className={`text-2xl font-black ${isSelected ? 'text-accent-blue' : 'text-text-primary'}`}
                >
                  €{plan.price}
                </Text>
              </View>

              <Text className="text-text-secondary font-medium mb-5">
                {plan.description}
              </Text>

              {/* Feature List */}
              <View className="space-y-3">
                {plan.features.map((feature, index) => (
                  <View key={index} className="flex-row items-center">
                    <View
                      className={`w-5 h-5 rounded-full items-center justify-center mr-3 ${isSelected ? 'bg-accent-blue/20' : 'bg-gray-100'}`}
                    >
                      <Text
                        className={`text-xs ${isSelected ? 'text-accent-blue' : 'text-text-secondary'}`}
                      >
                        ✦
                      </Text>
                    </View>
                    <Text className="text-text-primary font-medium text-sm">
                      {feature}
                    </Text>
                  </View>
                ))}
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Sticky Bottom Checkout Area */}
      <View className="absolute bottom-0 left-0 right-0 px-5 py-6 bg-white border-t border-gray-100 rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
        {loading ? (
          <ActivityIndicator size="large" color="#2563EB" />
        ) : (
          <TouchableOpacity
            className={`w-full py-4 rounded-2xl items-center flex-row justify-center ${
              isReady
                ? 'bg-accent-blue shadow-lg shadow-accent-blue/30'
                : 'bg-accent-blue/40'
            }`}
            onPress={handlePayment}
            disabled={!isReady}
          >
            <Text className="text-white text-lg font-bold tracking-wide">
              Initialize {selectedPlan.name} • €{selectedPlan.price}
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
};

export default MyQUpgradeScreen;
