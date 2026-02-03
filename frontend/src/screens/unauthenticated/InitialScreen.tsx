import { View, Text, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import logo from '../../assets/logo-remove.png';

const InitialScreen: React.FC = ({ navigation }: any) => {
  return (
    <View className="bg-bg-primary min-h-screen flex-1 items-center p-5">
      <Image
        source={logo}
        className="h-32 mt-32 mb-8"
        style={{ resizeMode: 'contain' }}
      />

      <View className="mt-14 w-full">
        <TouchableOpacity
          onPress={() => navigation.navigate('SignIn')}
          className="bg-accent-blue px-6 py-3 rounded-md items-center"
        >
          <Text className="text-white text-lg font-semibold">Login</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => navigation.navigate('SignUp')}
          className="px-6 py-3 mt-3 rounded-md items-center border border-accent-blue"
        >
          <Text className="text-accent-blue text-lg font-bold">Sign Up</Text>
        </TouchableOpacity>
      </View>

      <View className="h-0.5 w-full bg-gray-200 mt-36" />
      <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
        <Text className="text-accent-blue font-semibold text-lg mt-5">
          Forgot Password?
        </Text>
      </TouchableOpacity>
      <View className="h-0.5 w-full bg-gray-200 mt-5" />

      <TouchableOpacity>
        <Text className="text-text-primary font-semibold text-lg mt-5">
          Continue as Guest
        </Text>
      </TouchableOpacity>

      <View className="absolute bottom-10">
        <Text className="text-gray-500 text-sm">
          © 2024 MyQ Golf. All rights reserved.
        </Text>
      </View>
    </View>
  );
};

export default InitialScreen;
