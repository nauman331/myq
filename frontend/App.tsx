import './global.css';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import CombinedNav from './src/navigation/CombinedNav';
import { View } from 'react-native';
import React, { useEffect } from 'react';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from './src/store/store';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AlertNotificationRoot } from 'react-native-alert-notification';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { setuser, logout } from './src/store/slices/authSlice';
import { apiURL } from './src/utils/exports';
import { StripeProvider } from '@stripe/stripe-react-native';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000,
    },
  },
});

const AppContent: React.FC = () => {
  const dispatch = useDispatch();
  const { token } = useSelector((state: any) => state.auth);

  useEffect(() => {
    const fetchUserData = async () => {
      if (token) {
        try {
          const response = await fetch(`${apiURL}/api/v1/auth/me`, {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
          });
          if (response.ok) {
            const data = await response.json();
            console.log('Fetched user data:', data);
            console.log('User data structure:', data);
            dispatch(setuser(data.user));
          } else {
            dispatch(logout());
            console.error('Failed to fetch user data');
          }
        } catch (error) {
          dispatch(logout());
          console.error('Error fetching user data:', error);
        }
      }
    };
    fetchUserData();
  }, [token, dispatch]);

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <View className="flex-1 rounded-md ">
          <AlertNotificationRoot>
            <CombinedNav />
          </AlertNotificationRoot>
        </View>
      </NavigationContainer>
    </SafeAreaProvider>
  );
};

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <StripeProvider
        merchantIdentifier="merchant.identifier"
        publishableKey="pk_test_51P8072K3X8f04792j3v5Q1J1J1J1J1J1J1J1J1J1J1J1J1J1J1J1J1J1J1J1"
      >
        <QueryClientProvider client={queryClient}>
          <PersistGate loading={null} persistor={persistor}>
            <GestureHandlerRootView style={{ flex: 1 }}>
              <BottomSheetModalProvider>
                <AppContent />
              </BottomSheetModalProvider>
            </GestureHandlerRootView>
          </PersistGate>
        </QueryClientProvider>
      </StripeProvider>
    </Provider>
  );
};

export default App;
