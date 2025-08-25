import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  ActivityIndicator,
  RefreshControl
} from 'react-native';
import { useDispatch } from 'react-redux';
import { getNotificationSlice } from '../redux/HomeSlice';
import Ionicons from 'react-native-vector-icons/Ionicons';
import StatusBarPage from './StatusBarPage';
import HeaderCommon from './HeaderCommon';
import { screenHeight, screenWidth } from '../constants/Constant';
import { RFValue } from 'react-native-responsive-fontsize';
import { NotFound } from '../utils/NotFoundImage';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Notifications() {
  const dispatch = useDispatch();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const fetchNotifications = async () => {
    try {
      if (!refreshing) setLoading(true); // show loading only for first load
      const res = await dispatch(getNotificationSlice()).unwrap();
      if (res.status_code == 200) {
        setNotifications(res.data.data);
      }
    } catch (error) {
      console.log('ERROR IN NOTIFICATION ', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchNotifications();
  };

  const renderItem = ({ item }) => {
    return (
      <View style={styles.card}>
        {/* Left Side - Image */}
        <Image source={{ uri: item.image }} style={styles.avatar} />

        {/* Middle Content */}
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.description}>{item.description}</Text>
          <Text style={styles.date}>{item.date_time}</Text>
        </View>

        {/* Right Side - Bell Icon */}
        <Ionicons name="notifications-outline" size={22} color="#f44336" />
      </View>
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f5f5f5' }}>
      <HeaderCommon headername="Notification" />
      {loading ? (
        <View
          style={{
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <ActivityIndicator size={'large'} color={'orange'} />
        </View>
      ) : notifications.length > 0 ? (
        <FlatList
          data={notifications}
          keyExtractor={(item, index) => index.toString()}
          renderItem={renderItem}
          contentContainerStyle={{ paddingVertical: 8,
            gap:screenHeight * 2
           }}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['orange']} />
          }
        />
      ) : (
        <NotFound text="Notification not found"/>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#FCE6CF',
    marginHorizontal: screenWidth * 3,
    borderRadius: screenWidth * 2,
    padding: screenWidth * 2,
    alignItems: 'center',
    elevation: 2,
    gap: screenWidth * 3
  },
  avatar: {
    width: screenWidth * 10,
    height: screenWidth * 10,
    borderRadius: screenWidth * 5,
    backgroundColor: '#e0e0e0'
  },
  title: {
    fontSize: RFValue(10),
    fontWeight: 'bold',
    color: '#000'
  },
  description: {
    fontSize: RFValue(10),
    color: '#333',
    marginTop: 2
  },
  date: {
    fontSize: 12,
    color: '#777',
    marginTop: 2
  }
});
