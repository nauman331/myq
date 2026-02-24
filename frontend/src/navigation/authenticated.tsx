import { createStackNavigator } from '@react-navigation/stack';

import Home from '../screens/authenticated/Home';
import Profile from '../screens/authenticated/Profile';
import CameraScreen from '../screens/authenticated/CameraScreen';
import ResultScreen from '../screens/authenticated/ResultScreen';
import SpeakScreen from '../screens/authenticated/SpeakScreen';
import UpdateProfile from '../screens/authenticated/UpdateProfile';
import StripePayment from '../screens/authenticated/StripePayment';

import History from '../screens/authenticated/History';
import Recommendations from '../screens/authenticated/Recommendations';
import FavouriteVideos from '../screens/authenticated/FavouriteVideos';

const Stack = createStackNavigator();

export default function AuthenticatedStack() {
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{ headerShown: false, animation: 'slide_from_right' }}
    >
      <Stack.Screen name="Home" component={Home} />
      <Stack.Screen name="Camera" component={CameraScreen} />
      <Stack.Screen name="Profile" component={Profile} />
      <Stack.Screen name="UpdateProfile" component={UpdateProfile} />
      <Stack.Screen name="Result" component={ResultScreen} />
      <Stack.Screen name="SpeakScreen" component={SpeakScreen} />
      <Stack.Screen name="StripePayment" component={StripePayment} />

      <Stack.Screen name="Activity" component={History} />
      <Stack.Screen name="Recommendations" component={Recommendations} />
      <Stack.Screen name="FavouriteVideos" component={FavouriteVideos} />
    </Stack.Navigator>
  );
}
