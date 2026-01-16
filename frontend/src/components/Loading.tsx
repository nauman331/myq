import { View, Text, ActivityIndicator } from 'react-native';
import React from 'react';

const Loading = () => {
  return (
    <View>
      <ActivityIndicator size="large" color="blue" />
      <Text className="text-white font-bold text-lg">Loading</Text>
    </View>
  );
};

export default Loading;
