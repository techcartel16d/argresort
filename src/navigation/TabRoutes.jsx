import React, { useRef } from 'react';
import { Animated, StyleSheet, Text, Image, View } from 'react-native';
import {
  Notifications,
  HomeScreen,
  Profile,
  ServiceStatus,
  HomeServices,
  ServiceBooking,
  EditProfile,
  PrivacyPolicy,
  TermsConditions,
  HelpCenter,
  RefundPolicy,
  More,
  PoolBooking,
  Referral,
  ReferralList,
  ResortBooking,
  HotelBooking,
  ViewPoolBooking,
  SocialMedia,
} from '../screens';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Feather from 'react-native-vector-icons/Feather';

import { NavigationContainer } from '@react-navigation/native';
import { COLORS } from '../theme/theme';
import navigationStrings from '../constants/navigationStrings';
import PoolBookingHistoryScreen from '../screens/poolbooking/PoolBookingHistoryScreen';
import { screenHeight, screenWidth } from '../constants/Constant';
import { RFValue } from 'react-native-responsive-fontsize';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const NotificationBadge = ({ count }) => (
  <View style={[styles.badgeContainer, count === 0 && styles.hidden]}>
    <Text style={styles.badgeText}>{count}</Text>
  </View>
);

function HomeStack() {
  const tabOffsetValue = useRef(new Animated.Value(0)).current;
  const notificationCount = 10;
  return (
    <>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarShowLabel: false,
          tabBarActiveTintColor: COLORS.orange,
          tabBarInactiveTintColor: COLORS.white,
          tabBarStyle: {
            backgroundColor:"#1E2029",
            justifyContent: 'center',
            alignItems: 'center',
            height: screenHeight * 8,
            // position: 'absolute',
            // bottom: screenHeight * 2.5,
            // marginHorizontal: 10,
            borderWidth: 1,
            borderColor: COLORS.black,
            paddingTop: screenHeight * 1.5,
          },
          tabBarLabelStyle: {
            fontSize: RFValue(12),
          },
        }}
      >
        <Tab.Screen
          name="HomeMain"
          component={HomeScreen}
          options={{
            tabBarLabel: 'Home',
            tabBarIcon: ({ color, focused }) => (
              <Image
                source={
                  focused
                    ? require('../../assets/homefill.png')
                    : require('../../assets/home.png')
                }
                style={[styles.tabBarImage, { tintColor: color }]}
              />
            ),
          }}
        />
        {/* <Tab.Screen
          name="ViewPoolBooking"
          component={ViewPoolBooking}
          options={{
            tabBarLabel: 'Offers',
            tabBarIcon: ({ color, focused }) => {
              const iconSource = focused
                ? require('../../assets/bestpricefill.png')
                : require('../../assets/bestprice.png');
              const iconStyle = focused ? {} : { tintColor: color };

              return (
                <Image
                  source={iconSource}
                  style={[styles.tabBarImage, { ...iconStyle }]}
                />
              );
            },
          }}
        /> */}
        <Tab.Screen
          name="ServiceBooking"
          component={PoolBookingHistoryScreen}
          options={{
            tabBarLabel: 'History',
            tabBarIcon: ({ color, focused }) => (
              <Image
                source={
                  focused
                    ? require('../../assets/historyfill.png')
                    : require('../../assets/history.png')
                }
                style={[styles.tabBarImage, { tintColor: color }]}
              />
            ),
          }}
        />
        <Tab.Screen
          name="NotificationsButtom"
          component={Notifications}
          options={{
            tabBarLabel: 'Notifications',
            tabBarIcon: ({ color, focused }) => (
              <View>
                <Image
                  source={
                    focused
                      ? require('../../assets/bellfill.png')
                      : require('../../assets/bell.png')
                  }
                  style={[styles.tabBarImage, { tintColor: color }]}
                />

              </View>
            ),
          }}
        />

        <Tab.Screen
          name="More"
          component={More}
          options={{
            tabBarLabel: 'More',
            tabBarIcon: ({ color, focused }) => (
              <Image
                source={
                  focused
                    ? require('../../assets/morefill.png')
                    : require('../../assets/more.png')
                }
                style={[styles.tabBarImage, { tintColor: color }]}
              />
            ),
          }}
        />
      </Tab.Navigator>
    </>
  );
}

const TabRoutes = () => {
  return (

    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name={navigationStrings.HOMESCREEN}
        component={HomeStack}
      />

      {/* <Stack.Screen
        name={navigationStrings.EDITPROFILE}
        component={EditProfile}
      /> */}
      <Stack.Screen
        name={navigationStrings.PRIVACYPOLICY}
        component={PrivacyPolicy}
      />
      <Stack.Screen
        name={navigationStrings.TERMSCONDITIONS}
        component={TermsConditions}
      />
      <Stack.Screen
        name={navigationStrings.REFUNDPOLICY}
        component={RefundPolicy}
      />
      <Stack.Screen
        name={navigationStrings.HELPCENTER}
        component={HelpCenter}
      />
      <Stack.Screen name={navigationStrings.MORE} component={More} />
      <Stack.Screen
        name={navigationStrings.POOLBOOKING}
        component={PoolBooking}
      />
      <Stack.Screen name={navigationStrings.REFERRAL} component={Referral} />
      <Stack.Screen
        name={navigationStrings.REFERRALLIST}
        component={ReferralList}
      />
      <Stack.Screen
        name={navigationStrings.RESORTBOOKING}
        component={ResortBooking}
      />
      <Stack.Screen
        name={navigationStrings.HOTELBOOKING}
        component={HotelBooking}
      />
      <Stack.Screen
        name={navigationStrings.SOCIALMEDIA}
        component={SocialMedia}
      />
      {/* <Stack.Screen
          name={navigationStrings.VIEWPOOLBOOKING}
          component={ViewPoolBooking}
        /> */}
    </Stack.Navigator>
  );
};

export default TabRoutes;

const styles = StyleSheet.create({
  badgeContainer: {
    height: 20,
    width: 20,
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: COLORS.orange,
    borderRadius: 20,
    paddingHorizontal: 6,
    paddingVertical: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: 'white',
    fontSize: RFValue(12),
    fontWeight: 'bold',
  },
  hidden: {
    display: 'none',
  },
  tabBarImage: {
    width: screenWidth * 5.5,
    height: screenWidth * 5.5,
  },
});
