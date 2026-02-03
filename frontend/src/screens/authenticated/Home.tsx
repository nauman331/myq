import React from 'react';
import { View, Image, Text, TouchableOpacity } from 'react-native';
import logo from '../../assets/logo-remove.png';
import golfImage from '../../assets/golf-close-shot.jpg';
import footballImage from '../../assets/football-close-shot.jpg';
import basketballImage from '../../assets/basketball-close-shot.jpg';
import { ArrowBigRight } from 'lucide-react-native';
import Header from '../../components/Header';

const Home: React.FC = ({ navigation }: any) => {
  return (
    <View className="bg-bg-primary flex-1 items-center p-5">
      <Header />
      <Image
        source={logo}
        className="h-32 mb-8"
        style={{ resizeMode: 'contain' }}
      />
      {/* golf image section */}
      <TouchableOpacity
        onPress={() => navigation.navigate('GolfDrills')}
        className="h-56 w-full bg-white shadow-md rounded-lg mt-5 items-center border border-accent-blue"
      >
        <Image
          source={golfImage}
          className="h-44 w-full rounded-t-lg"
          style={{ resizeMode: 'cover' }}
        />
        <Text className="absolute bottom-14 left-5 text-white text-2xl font-bold">
          Golf
        </Text>
        <View className="mt-2 items-center justify-between flex-row px-4 w-full">
          <Text className="text-accent-blue font-semibold text-lg">
            Start Training
          </Text>
          <ArrowBigRight color={'#2563EB'} size={20} />
        </View>
      </TouchableOpacity>
      {/* football and basketball boxes side by side */}
      <View className="flex-row justify-between w-full mt-5">
        <View className="h-48 w-[48%] bg-accent-blue shadow-md rounded-lg items-center border border-accent-blue mr-2">
          <Image
            source={footballImage}
            className="h-36 w-full rounded-t-lg"
            style={{ resizeMode: 'cover' }}
          />
          <Text className="text-white font-extrabold text-lg mt-2">
            Coming Soon
          </Text>
        </View>
        <View className="h-48 w-[48%] bg-accent-blue shadow-md rounded-lg items-center border border-accent-blue ml-2">
          <Image
            source={basketballImage}
            className="h-36 w-full rounded-t-lg"
            style={{ resizeMode: 'cover' }}
          />
          <Text className="text-white font-extrabold text-lg mt-2">
            Coming Soon
          </Text>
        </View>
      </View>

      <View className="h-0.5 w-full bg-gray-200 mt-16" />
      <Text className="text-text-secondary font-bold text-2xl mt-5">
        More Sports Coming Soon
      </Text>
    </View>
  );
};

export default Home;
