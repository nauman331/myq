import { createStackNavigator } from '@react-navigation/stack';
import SplashScreen from '../screens/unauthenticated/SplashScreen';
import SignIn from '../screens/unauthenticated/SignIn';
import InitialScreen from '../screens/unauthenticated/InitialScreen';
import SignUp from '../screens/unauthenticated/SignUp';
import SignUpProfile from '../screens/unauthenticated/SignUpProfile';
import SignUpComplete from '../screens/unauthenticated/SignUpComplete';
import CoachSelect from '../screens/unauthenticated/CoachSelect';
import ForgotPassword from '../screens/unauthenticated/ForgotPassword';
import VerifyOTP from '../screens/unauthenticated/VerifyOTP';

const Stack = createStackNavigator();

export default function UnauthenticatedStack() {
  return (
    <Stack.Navigator
      initialRouteName="SplashScreen"
      screenOptions={{ headerShown: false, animation: 'slide_from_right' }}
    >
      <Stack.Screen name="SplashScreen" component={SplashScreen} />
      <Stack.Screen name="InitialScreen" component={InitialScreen} />
      <Stack.Screen name="SignIn" component={SignIn} />
      <Stack.Screen name="SignUp" component={SignUp} />
      <Stack.Screen name="SignUpProfile" component={SignUpProfile} />
      <Stack.Screen name="CoachSelect" component={CoachSelect} />
      <Stack.Screen name="SignUpComplete" component={SignUpComplete} />
      <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
      <Stack.Screen name="VerifyOTP" component={VerifyOTP} />
    </Stack.Navigator>
  );
}
