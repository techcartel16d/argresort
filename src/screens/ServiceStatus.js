import { StyleSheet, Text, View, ScrollView, SafeAreaView } from 'react-native';
import React from 'react';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import StatusBarPage from './StatusBarPage';
import HeaderCommon from './HeaderCommon';
import { styles } from '../components/Style';
import { COLORS } from '../theme/theme';

export default function ServiceStatus() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.white }}>
      <StatusBarPage />
      <HeaderCommon headername="Best Price - ARG Resort" />
      <ScrollView contentContainerStyle={styles.resortContainer}>
        <Text style={styles.resortComingSoonText}>Coming Soon</Text>
      </ScrollView>
    </SafeAreaView>
  );
}
