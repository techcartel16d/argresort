import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import {
  Login,
  Register,
  Forgot,
  ResetPassword,
  OtpScreen,
  Notifications,
  PoolBooking,
  EditProfile,
} from '../screens';
import TabRoutes from './TabRoutes';
import { navigationRef } from '../constants/NavigationUtil';
import CreateNewPassword from '../forms/CreateNewPassword';
import SplashScreen from '../screens/SplashScreen';
import UserDetailsScreen from '../screens/UserDetailsScreen';
import PoolScreen from '../screens/poolbooking/PoolScreen';
import PaymentResponseScree from '../screens/PaymentResponseScree';
import PoolBookingHistoryScreen from '../screens/poolbooking/PoolBookingHistoryScreen';
import WalletScreen from '../screens/WalletScreen';
import WalletHistoryScreen from '../screens/WalletHistoryScreen';
import PoolBookingDetailsByIdScreen from '../screens/poolbooking/PoolBookingDetailsByIdScreen';
import HelpAndSupportScreen from '../screens/HelpAndSupportScreen';
import UpdateForgotPasswordScreen from '../forms/forgot/UpdateForgotPasswordScreen';
import UserProfileScreen from '../screens/UserProfileScreen';

// Navigators
const Stack = createNativeStackNavigator();
// Auth Stack
const AuthStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="LoginScreen" component={Login} />
    <Stack.Screen name="RegisterScreen" component={Register} />
    <Stack.Screen name="ForgotScreen" component={Forgot} />
    <Stack.Screen name="ResetPasswordScreen" component={ResetPassword} />
    <Stack.Screen name="OtpScreen" component={OtpScreen} />
    <Stack.Screen name="CreateNewPassword" component={CreateNewPassword} />
    <Stack.Screen name="UserDetailsScreen" component={UserDetailsScreen} />
    <Stack.Screen name="UpdateForgotPasswordScreen" component={UpdateForgotPasswordScreen} />
  </Stack.Navigator>
);

// Main Navigation
const MainNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="SplashScreen" component={SplashScreen} />
      <Stack.Screen name="AuthStack" component={AuthStack} />
      <Stack.Screen name="TabRoutes" component={TabRoutes} />
      <Stack.Screen name="Notifications" component={Notifications} />
      <Stack.Screen name="PoolScreen" component={PoolScreen} />
      <Stack.Screen name="PoolBooking" component={PoolBooking} />
      <Stack.Screen name="PaymentResponseScree" component={PaymentResponseScree} />
      <Stack.Screen name="WalletScreen" component={WalletScreen} />
      <Stack.Screen name="WalletHistoryScreen" component={WalletHistoryScreen} />
      <Stack.Screen name="PoolBookingDetailsByIdScreen" component={PoolBookingDetailsByIdScreen} />
      <Stack.Screen name="HelpAndSupportScreen" component={HelpAndSupportScreen} />
      <Stack.Screen name="UserProfileScreen" component={UserProfileScreen} />
      <Stack.Screen name="EditProfile" component={EditProfile} />

    </Stack.Navigator>
  );
};

const AllRoutes = () => {
  return (
    <NavigationContainer ref={navigationRef}>
      <MainNavigator />
    </NavigationContainer>
  );
};

export default AllRoutes;

const styles = StyleSheet.create({});
