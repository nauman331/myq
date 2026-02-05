import { TouchableOpacity, View, Image, Text } from 'react-native';
import profileImg from '../assets/profile.jpeg';
import { SafeAreaView } from 'react-native-safe-area-context';
import logo from '../assets/logo.png';
import { useNavigation } from '@react-navigation/native';
interface HeaderProps {
  title?: string;
}

const Header: React.FC<HeaderProps> = ({ title = 'MyQ Sports' }) => {
  const navigation = useNavigation();
  return (
    <SafeAreaView className="w-full">
      <View className="flex-row items-center px-4 py-3 shadow-md border-b border-gray-100">
        <Image
          source={logo}
          className="h-10 w-10 mr-3 rounded-full bg-gray-100"
          style={{ resizeMode: 'contain' }}
        />
        <Text className="text-2xl font-bold text-accent-blue tracking-tight flex-1">
          {title}
        </Text>
        <TouchableOpacity
          onPress={() => navigation.navigate('Profile' as never)}
          className="ml-2"
        >
          <Image
            source={profileImg}
            className="h-10 w-10 rounded-full bg-gray-200 border-2 border-accent-blue"
            style={{ resizeMode: 'cover' }}
          />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default Header;
