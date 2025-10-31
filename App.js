import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, View, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { getUserData } from './src/utils/storage';

// Auth Screens
import WelcomeScreen from './src/screens/WelcomeScreen';
import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';

// Farmer Screens
import FarmerHomeScreen from './src/screens/farmer/FarmerHomeScreen';

// Customer Screens
import CustomerHomeScreen from './src/screens/customer/CustomerHomeScreen';

const Stack = createStackNavigator();

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    try {
      const userData = await getUserData();
      setUser(userData);
    } catch (error) {
      console.error('Error checking user:', error);
    } finally {
      setLoading(false);
    }
  };

  // Re-check user data periodically (for logout detection)
  useEffect(() => {
    const interval = setInterval(async () => {
      const userData = await getUserData();
      if (!userData && user) {
        setUser(null);
      } else if (userData && !user) {
        setUser(userData);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [user]);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2e7d32" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!user ? (
          // Auth Stack
          <>
            <Stack.Screen name="Welcome" component={WelcomeScreen} />
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Register" component={RegisterScreen} />
          </>
        ) : user.role === 'farmer' ? (
          // Farmer Stack
          <>
            <Stack.Screen name="FarmerHome">
              {(props) => <FarmerHomeScreen {...props} user={user} />}
            </Stack.Screen>
            {/* Add more farmer screens here */}
          </>
        ) : (
          // Customer Stack
          <>
            <Stack.Screen name="CustomerHome">
              {(props) => <CustomerHomeScreen {...props} user={user} />}
            </Stack.Screen>
            {/* Add more customer screens here */}
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
});
