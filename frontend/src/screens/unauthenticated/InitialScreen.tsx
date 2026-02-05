import { View, Text, Image, TouchableOpacity, Alert } from 'react-native';
import React from 'react';
import logo from '../../assets/logo-remove.png';
import GoogleIcon from '../../assets/google-icon.png';
import AppleIcon from '../../assets/ios-icon.png';

const InitialScreen: React.FC = ({ navigation }: any) => {
  const handleGoogleSignIn = async () => {
    try {
      Alert.alert(
        'Google Sign-In',
        'Google Sign-In implementation coming soon',
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to sign in with Google');
    }
  };

  const handleAppleSignIn = async () => {
    try {
      Alert.alert('Apple Sign-In', 'Apple Sign-In implementation coming soon');
    } catch (error) {
      Alert.alert('Error', 'Failed to sign in with Apple');
    }
  };

  return (
    <View className="bg-bg-primary flex-1 items-center p-5">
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
          <Text className="text-white text-lg font-semibold">Log In</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => navigation.navigate('SignUp')}
          className="px-6 py-3 mt-3 rounded-md items-center border border-accent-blue"
        >
          <Text className="text-accent-blue text-lg font-bold">Sign Up</Text>
        </TouchableOpacity>
      </View>

      <View className="h-0.5 w-full bg-gray-200 mt-32" />

      {/* Login with Google and Apple */}
      <View className="mt-8 w-full gap-3">
        <TouchableOpacity
          onPress={handleAppleSignIn}
          className="flex-row items-center justify-center px-6 py-3 rounded-md border border-gray-300"
        >
          <Image
            source={AppleIcon}
            style={{
              width: 24,
              height: 24,
              marginRight: 8,
            }}
          />
          <Text className="text-black text-base font-semibold">
            Sign in with Apple
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleGoogleSignIn}
          className="flex-row items-center justify-center px-6 py-3 rounded-md border border-gray-300"
        >
          <Image
            source={GoogleIcon}
            style={{
              width: 24,
              height: 24,
              marginRight: 8,
            }}
          />
          <Text className="text-black text-base font-semibold">
            Sign in with Google
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default InitialScreen;
