import { createStackNavigator } from '@react-navigation/stack';
import Home from '../screens/authenticated/Home';
import Profile from '../screens/authenticated/Profile';
import CameraScreen from '../screens/authenticated/CameraScreen';
import ResultScreen from '../screens/authenticated/ResultScreen';
import SpeakScreen from '../screens/authenticated/SpeakScreen';
import SelectCoachScreen from '../screens/authenticated/SelectCoachScreen';

const Stack = createStackNavigator();

export default function AuthenticatedStack() {
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{ headerShown: false, animation: 'slide_from_right' }}
    >
      <Stack.Screen name="Home" component={Home} />
      <Stack.Screen name="Activity" component={Home} />
      <Stack.Screen name="Camera" component={CameraScreen} />
      <Stack.Screen name="Profile" component={Profile} />
      <Stack.Screen name="Result" component={ResultScreen} />
      <Stack.Screen name="SpeakScreen" component={SpeakScreen} />
      <Stack.Screen name="SelectCoach" component={SelectCoachScreen} />
    </Stack.Navigator>
  );
}
