import { View, Text, ActivityIndicator } from 'react-native';
import React from 'react';

const Loading = () => {
  return (
    <View className="items-center justify-center p-6">
      <View className="bg-blue-50 rounded-full p-6 mb-4">
        <ActivityIndicator size="large" color="#0c4a6e" />
      </View>
      <Text className="text-blue-950 font-bold text-lg">Loading...</Text>
      <Text className="text-gray-600 text-sm mt-1">Please wait</Text>
    </View>
  );
};

export default Loading;
