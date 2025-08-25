import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {AllServices} from '.';
import StatusBarPage from './StatusBarPage';
import HeaderCommon from './HeaderCommon';

export default function HomeServices() {
  return (
    <View style={{flex: 1}}>
      <StatusBarPage />
      <HeaderCommon headername="All Services" />
      <View style={{marginTop: 20}}>
        <AllServices />
      </View>
    </View>
  );
}
