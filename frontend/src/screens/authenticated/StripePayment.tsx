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
    stripeAmount: 999, // Amount in cents
  },
  {
    id: 'premium_monthly',
    name: 'Premium AI Coach',
    description: 'Unlimited AI + Drills',
    features: [
      'Unlimited swing analysis',
      'Personalized drills',
      'Voice coach',
    ],
    price: 29.99,
    stripeAmount: 2999,
  },
  {
    id: 'elite_annual',
    name: 'Elite Tour Package',
    description: 'Premium + Human Pro Review',
    features: [
      'All Premium features',
      '1-on-1 monthly pro review',
      'Priority support',
    ],
    price: 99.99,
    stripeAmount: 9999,
  },
];

// If using React Navigation, pass 'navigation' as a prop
const MyQUpgradeScreen: React.FC<{ navigation?: any }> = ({ navigation }) => {
  const { initPaymentSheet, presentPaymentSheet } = useStripe();
  const [loading, setLoading] = useState(true);
  const [isReady, setIsReady] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(SUBSCRIPTION_PLANS[1]); // Default to Premium

  // Re-initialize Stripe whenever the user changes their plan selection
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
          // Pass the selected plan details to your backend to calculate the correct amount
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
        'Failed to connect to the payment server.',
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
      merchantDisplayName: 'MyQ Golf',
      customerId: customer,
      customerSessionClientSecret: customerSessionClientSecret,
      paymentIntentClientSecret: paymentIntent,
      appearance: {
        colors: {
          primary: '#059669', // Emerald-600 to match the golf theme
          background: '#ffffff',
        },
        shapes: {
          borderRadius: 12,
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
        Alert.alert('Payment failed', error.message);
      }
    } else {
      Alert.alert(
        'Success',
        `Welcome to ${selectedPlan.name}! Your account has been upgraded.`,
      );
      // TODO: Navigate to success screen or unlock features
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      {/* Header with Back Arrow */}
      <View className="flex-row items-center px-4 py-4 border-b border-slate-200 bg-white">
        <TouchableOpacity
          onPress={() => navigation?.goBack()}
          className="p-2 -ml-2 rounded-full active:bg-slate-100"
        >
          {/* You can replace this Text with a proper icon like <Feather name="arrow-left" size={24} /> */}
          <Text className="text-2xl text-slate-800 font-bold">←</Text>
        </TouchableOpacity>
        <Text className="text-lg font-bold text-slate-900 ml-4">
          Upgrade MyQ
        </Text>
      </View>

      <ScrollView className="flex-1 px-5 pt-6 pb-20">
        <Text className="text-3xl font-extrabold text-slate-900 mb-2">
          Elevate Your Game
        </Text>
        <Text className="text-base text-slate-500 mb-8">
          Choose the perfect AI coaching plan to lower your handicap.
        </Text>

        {/* Plan Selection Cards */}
        {SUBSCRIPTION_PLANS.map(plan => {
          const isSelected = selectedPlan.id === plan.id;
          return (
            <TouchableOpacity
              key={plan.id}
              activeOpacity={0.8}
              onPress={() => setSelectedPlan(plan)}
              className={`mb-4 p-5 rounded-2xl border-2 ${
                isSelected
                  ? 'border-emerald-500 bg-emerald-50/50'
                  : 'border-slate-200 bg-white'
              }`}
            >
              <View className="flex-row justify-between items-center mb-2">
                <Text
                  className={`text-lg font-bold ${isSelected ? 'text-emerald-700' : 'text-slate-900'}`}
                >
                  {plan.name}
                </Text>
                <Text
                  className={`text-xl font-extrabold ${isSelected ? 'text-emerald-700' : 'text-slate-900'}`}
                >
                  €{plan.price}
                </Text>
              </View>

              <Text className="text-slate-600 font-medium mb-3">
                {plan.description}
              </Text>

              {/* Feature List */}
              <View className="mt-2 space-y-2">
                {plan.features.map((feature, index) => (
                  <View key={index} className="flex-row items-center">
                    <Text
                      className={`text-sm ${isSelected ? 'text-emerald-600' : 'text-slate-400'} mr-2`}
                    >
                      ✓
                    </Text>
                    <Text className="text-slate-600 text-sm">{feature}</Text>
                  </View>
                ))}
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Sticky Bottom Checkout Area */}
      <View className="px-5 py-6 bg-white border-t border-slate-200 shadow-2xl">
        {loading ? (
          <ActivityIndicator size="large" color="#059669" />
        ) : (
          <TouchableOpacity
            className={`w-full py-4 rounded-xl items-center flex-row justify-center ${
              isReady ? 'bg-emerald-600' : 'bg-emerald-300'
            }`}
            onPress={handlePayment}
            disabled={!isReady}
          >
            <Text className="text-white text-lg font-bold">
              Pay €{selectedPlan.price}
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
};

export default MyQUpgradeScreen;
