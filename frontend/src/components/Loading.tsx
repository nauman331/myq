import { View, Text, ActivityIndicator } from 'react-native';
import React from 'react';

const Loading = () => {
  return (
    <View>
      <ActivityIndicator size="large" className="text-blue-950" />
      <Text className="text-blue-950 font-bold text-lg">Loading</Text>
    </View>
  );
};

export default Loading;
