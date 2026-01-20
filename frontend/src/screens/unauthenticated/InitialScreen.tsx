import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Dimensions,
  StatusBar,
} from 'react-native';
import React from 'react';
import initialscreenimage from '../../assets/logo.png';

const InitialScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { height } = Dimensions.get('window');

  return (
    <View className="flex-1 bg-blue-950">
      <StatusBar barStyle="dark-content" />

      {/* Top Section - Logo and Branding */}
      <View className="flex-1 items-center justify-center px-8">
        <View className="items-center">
          <View className="bg-white rounded-full h-32 w-32 p-1 shadow-lg mb-8">
            <Image
              source={initialscreenimage}
              className="w-full h-full object-contain rounded-full"
              style={{ resizeMode: 'contain' }}
            />
          </View>
          <Text className="text-4xl font-bold text-white text-center mb-3">
            MyQ Golf
          </Text>
          <Text className="text-lg text-sky-200 text-center">
            Your Personal AI Golf Coach
          </Text>
        </View>
      </View>

      <View
        style={{ minHeight: height * 0.5 }}
        className="w-full bg-white rounded-t-[32px] px-8 py-10 shadow-2xl"
      >
        <View className="mb-8">
          <Text className="text-2xl font-bold text-gray-900 text-center leading-tight mb-4">
            Learn Golf with AI-Powered Coaching
          </Text>
          <Text className="text-base text-gray-600 text-center leading-relaxed">
            Just play your game! Our AI instructor analyzes your performance in
            real-time and provides personalized feedback to help you improve.
          </Text>
        </View>

        <View className="flex-row justify-center mb-10 flex-wrap gap-2">
          <View className="bg-blue-50 px-4 py-2 rounded-full">
            <Text className="text-blue-700 font-medium text-sm">
              📹 Video Analysis
            </Text>
          </View>
          <View className="bg-green-50 px-4 py-2 rounded-full">
            <Text className="text-green-700 font-medium text-sm">
              🎯 Instant Feedback
            </Text>
          </View>
          <View className="bg-purple-50 px-4 py-2 rounded-full">
            <Text className="text-purple-700 font-medium text-sm">
              📊 Progress Tracking
            </Text>
          </View>
        </View>

        <View className="space-y-3">
          <TouchableOpacity
            onPress={() => navigation.navigate('SignIn')}
            className="bg-blue-950 px-8 py-4 w-full rounded-2xl shadow-md active:bg-blue-900"
            activeOpacity={0.8}
          >
            <Text className="text-white font-bold text-center text-lg">
              Get Started
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              console.log('Learn More pressed');
            }}
            className="bg-gray-200 mt-5 px-8 py-4 w-full rounded-2xl active:bg-gray-300"
            activeOpacity={0.8}
          >
            <Text className="text-gray-800 font-semibold text-center text-lg">
              Learn More
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default InitialScreen;
