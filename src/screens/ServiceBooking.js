import { SafeAreaView, StyleSheet, Text, View, ScrollView } from 'react-native';
import React from 'react';
import StatusBarPage from './StatusBarPage';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { COLORS } from '../theme/theme';
import { styles } from '../components/Style';
import { useNavigation } from '@react-navigation/native';
import HeaderCommon from './HeaderCommon';

export default function ServiceBooking() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <StatusBarPage />
      <HeaderCommon headername="My Booking" />
      <ScrollView>
        <View style={styles.myBookingPage}>
          <Text style={styles.myBookingText}>Pool Booking</Text>
          <View style={styles.myBookingBox}>
            <Text style={styles.myBookingLeft}>Booking ID</Text>
            <Text style={styles.myBookingRight}>#78958569</Text>
          </View>
          <View style={styles.myBookingBrder} />
          <View style={styles.myBookingBox}>
            <Text style={styles.myBookingLeft}>Date & Time</Text>
            <Text style={styles.myBookingRight}>26 May 2025</Text>
          </View>
          <View style={styles.myBookingBrder} />
          <View style={styles.myBookingBox}>
            <Text style={styles.myBookingLeft}>Bill</Text>
            <Text style={styles.myBookingRight}>200 ₹</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
