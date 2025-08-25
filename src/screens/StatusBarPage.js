import { StyleSheet, View, NativeModules, StatusBar } from 'react-native';
import React from 'react';
import { COLORS } from '../theme/theme';
import { screenHeight } from '../constants/Constant';

const { StatusBarManager } = NativeModules;
const height = StatusBarManager.HEIGHT;

const StatusBarPage = () => {
  return (
    <View
      style={{
        paddingTop: Platform.OS === 'android' ? screenHeight * 3 : 0,
      }}
    >
      <StatusBar
        translucent
        barStyle={'dark-content'}
        backgroundColor={'#fff'}
      />
    </View>
  );
};

export default StatusBarPage;

