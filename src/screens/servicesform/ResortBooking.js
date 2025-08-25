import { StyleSheet, Text, View, ScrollView } from 'react-native';
import React from 'react';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import StatusBarPage from '../StatusBarPage';
import HeaderCommon from '../HeaderCommon';
import { styles } from '../../components/Style';
import { COLORS } from '../../theme/theme';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Notifications() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.white }}>
      <HeaderCommon headername="Resort Booking" />
      <ScrollView contentContainerStyle={styles.resortContainer}>
        <Text style={styles.resortComingSoonText}>Coming Soon</Text>
      </ScrollView>
    </SafeAreaView>
  );
}
