import { SafeAreaView, StatusBar, StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'
import AllRoutes from './src/navigation/AllRoutes'
import { requestNotificationPermission } from './src/utils/requestPermissions';
import { registerNotificationListeners } from './src/utils/notificationService';
import StatusBarPage from './src/screens/StatusBarPage';

const App = () => {
  useEffect(() => {
    (async () => {
      requestNotificationPermission();
    })();
  }, []);

  useEffect(() => {
    registerNotificationListeners(); // register all notification listeners
  }, [])

  return (
    <>
      {/* <StatusBarPage /> */}
      <StatusBar backgroundColor={'#fff'} barStyle={'dark-content'} />
      <AllRoutes />
    </>
  )
}

export default App

const styles = StyleSheet.create({})