import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { View, Platform, Text } from 'react-native';
import Home from '../screens/authenticated/Home';
import Profile from '../screens/authenticated/Profile';
import CameraScreen from '../screens/authenticated/CameraScreen';
import ResultScreen from '../screens/authenticated/ResultScreen';
import {
  Home as HomeIcon,
  User,
  Activity,
  CameraIcon,
} from 'lucide-react-native';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#ffffff',
          height: 70,
          position: 'absolute',
          bottom: 10,
          left: 20,
          right: 20,
          borderRadius: 35,
          borderTopWidth: 0,
          shadowColor: '#000',
          shadowOffset: {
            width: 0,
            height: 10,
          },
          shadowOpacity: 0.1,
          shadowRadius: 10,
          elevation: 5,
          paddingBottom: 0,
        },
        tabBarActiveTintColor: '#172554',
        tabBarInactiveTintColor: '#9CA3AF',
        tabBarShowLabel: false,
        tabBarIcon: ({ focused, color }) => {
          let IconComponent;
          let iconSize = 24;

          if (route.name === 'Home') {
            IconComponent = HomeIcon;
          } else if (route.name === 'Camera') {
            IconComponent = CameraIcon;
          } else if (route.name === 'Activity') {
            IconComponent = Activity;
          } else if (route.name === 'Profile') {
            IconComponent = User;
          }

          return (
            <View
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                width: 50,
                height: 50,
                borderRadius: 25,
                backgroundColor: focused ? '#172554' : 'transparent',
                transform: [{ translateY: 15 }],
                shadowColor: focused ? '#172554' : 'transparent',
                shadowOffset: { width: 0, height: 8 },
                shadowOpacity: focused ? 0.3 : 0,
                shadowRadius: 8,
                elevation: focused ? 10 : 0,
              }}
            >
              {IconComponent && (
                <IconComponent
                  size={iconSize}
                  color={focused ? '#ffffff' : color}
                  strokeWidth={focused ? 2.5 : 2}
                />
              )}
              {focused && (
                <Text className="text-white text-xs mt-1 font-semibold">
                  {route.name}
                </Text>
              )}
            </View>
          );
        },
      })}
      initialRouteName="Home"
      backBehavior="history"
    >
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          tabBarLabel: 'Home',
        }}
      />
      <Tab.Screen
        name="Activity"
        component={Home}
        options={{
          tabBarLabel: 'Activity',
        }}
      />
      <Tab.Screen
        name="Camera"
        component={CameraScreen}
        options={{
          tabBarLabel: 'Camera',
        }}
      />
      <Tab.Screen
        name="Profile"
        component={Profile}
        options={{
          tabBarLabel: 'Account',
        }}
      />
    </Tab.Navigator>
  );
}

export default function AuthenticatedStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainTabs" component={TabNavigator} />
      <Stack.Screen name="Result" component={ResultScreen} />
    </Stack.Navigator>
  );
}
