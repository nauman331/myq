import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  ImageBackground,
} from 'react-native';
import React from 'react';
import backgroundimg from '../../assets/golf-coach.jpg';
import Header from '../../components/Header';

const GolfDrills: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { height } = Dimensions.get('window');

  return (
    <>
      <Header onProfilePress={() => navigation.navigate('Profile')} />
      <ImageBackground
        source={backgroundimg}
        className="flex-1 w-full h-full"
        resizeMode="cover"
      >
        <StatusBar barStyle="dark-content" />

        {/* Overlay Title */}
        <View
          className="absolute left-0 right-0 items-center z-20"
          style={{ top: 60 }}
        >
          <Text
            className="text-bg-primary font-bold text-4xl mt-10"
            style={{
              textShadowColor: '#000',
              textShadowOffset: { width: 0, height: 2 },
              textShadowRadius: 8,
              letterSpacing: 1,
            }}
          >
            MyQ Golf Academy
          </Text>
        </View>

        {/* Main Content Section */}
        <View
          className="w-full bg-bg-primary rounded-t-[32px] px-8 py-10 shadow-2xl mt-auto"
          style={{ minHeight: height * 0.5 }}
        >
          <View className="mb-8">
            <Text className="text-2xl font-bold text-gray-900 text-left leading-tight">
              Today's Golf Drills
            </Text>
          </View>
          <View className="items-center w-full bg-white rounded-lg p-4 shadow-md flex-row justify-between">
            <Text className="text-2xl font-extrabold text-gray-800">
              Putting Practice
            </Text>
            <TouchableOpacity
              className="bg-accent-blue rounded-lg py-3 px-8"
              onPress={() => navigation.navigate('SpeakScreen')}
            >
              <Text className="text-white text-lg font-semibold">Start</Text>
            </TouchableOpacity>
          </View>
          <View className="items-center w-full bg-white rounded-lg p-4 shadow-md flex-row justify-between mt-5">
            <Text className="text-2xl font-extrabold text-gray-800">
              Swing Analysis
            </Text>
            <TouchableOpacity
              className="bg-accent-blue rounded-lg py-3 px-8"
              onPress={() => navigation.navigate('SpeakScreen')}
            >
              <Text className="text-white text-lg font-semibold">Analyze</Text>
            </TouchableOpacity>
          </View>

          <Text className="font-extrabold text-2xl mt-8">Training Tips</Text>

          <View className="flex-row items-center justify-between w-full gap-2 mt-5">
            <View className="bg-white py-5 shadow-lg rounded-lg w-[48%]">
              <Text className="font-bold text-center">Bunker Shots</Text>
            </View>
            <View className="bg-white py-5 shadow-lg rounded-lg w-[48%]">
              <Text className="font-bold text-center">Course Strategy</Text>
            </View>
          </View>
        </View>
      </ImageBackground>
    </>
  );
};

export default GolfDrills;
