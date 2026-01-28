import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { View, Platform } from 'react-native';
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
          backgroundColor: '#eee',
          height: Platform.OS === 'ios' ? 90 : 70,
          paddingBottom: Platform.OS === 'ios' ? 30 : 10,
          paddingTop: 10,
          borderTopWidth: 1,
          shadowOpacity: 0.1,
          shadowRadius: 12,
          position: 'absolute',
          marginHorizontal: -12,
          marginBottom: -12,
        },
        tabBarActiveTintColor: '#172554',
        tabBarInactiveTintColor: '#9CA3AF',
        tabBarShowLabel: true,
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
          marginTop: 4,
        },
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
                width: 44,
                height: 44,
                borderRadius: 22,
                backgroundColor: focused ? '#dbeafe' : 'transparent',
              }}
            >
              {IconComponent && (
                <IconComponent
                  size={iconSize}
                  color={color}
                  strokeWidth={focused ? 2.5 : 2}
                />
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
