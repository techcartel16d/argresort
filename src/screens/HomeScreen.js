import {
  View,
  Text,
  ScrollView,
  ImageBackground,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import StatusBarPage from './StatusBarPage';
import Header from './HeaderHome';
import Slider from './Slider';
import { styles } from '../components/Style';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { COLORS } from '../theme/theme';
import { useNavigation } from '@react-navigation/native';
import { HomeSlice } from '../redux/HomeSlice';
import { useDispatch } from 'react-redux';
import { navigate, replace } from '../constants/NavigationUtil';
import { removeItem, setItem } from '../utils/mmkvStorage';
import CustomAlertModal from '../components/CustomAlertModal';
import { screenHeight } from '../constants/Constant';
import { getUserProfileSlice } from '../redux/UserSlice';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const dispatch = useDispatch()
  const [modalVisible, setModalVisible] = useState(false);
  const [alertType, setAlertType] = useState('error');
  const [alertMessage, setAlertMessage] = useState('');
  const [slider, setSlider] = useState([])
  const [loading, setLoading] = useState(false)

  const showAlert = (type, message) => {
    setAlertType(type);
    setAlertMessage(message);
    setModalVisible(true);

  };
  const homepage = async () => {
    setLoading(true)
    try {
      const res = await dispatch(HomeSlice()).unwrap();
      if (res.status_code == 200) {
        console.log("home response==>", res)
        setSlider(res.slider)
      } else {

        console.log("home response==>", res)

      }
    } catch (error) {
      console.log("ERROR IN HOME PAGE", error)
      if (error.message == "Unauthenticated.") {
        showAlert('error', error.message)
        removeItem('token')
        removeItem("user")

      }
    } finally {
      setLoading(false)
    }
  }


  const getUserProfile = async () => {
    try {
      const res = await dispatch(getUserProfileSlice()).unwrap();
      console.log("resp", res);
      if (res.status_code == 200) {
        setItem('user', res.data)
      }
    } catch (error) {
      console.log("ERROR IN FETCH USER PROFILE", error)
    }
  }




  useEffect(() => {
    getUserProfile()
    homepage()
  }, [])


  const navigation = useNavigation();
  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: COLORS.white,
        // paddingBottom: 70,
      }}
    >
      <Header />
      <ScrollView contentContainerStyle={{
        paddingBottom: screenHeight * 10,
      }}>
        <View style={{ marginBottom: 10 }}>
          {
            slider.length > 0 ? (

              <Slider sliderImg={slider} />
            ) : (
              <ActivityIndicator size={'large'} color={'orange'} />
            )
          }
        </View>
        {/* <View>
          <Text style={styles.HomeScreenTitle}>Home Services</Text>
          <AllServices />
        </View> */}
        <View style={styles.poolBookingBox}>
          <TouchableOpacity activeOpacity={0.7} onPress={() => navigate('PoolScreen')}>


            <ImageBackground
              style={styles.poolBG}
              source={require('../../assets/images/pool.jpg')}
            >
              {/* Black overlay with opacity */}
              <View style={styles.overlay}>
                <Text style={styles.poolBookingText}>Pool Booking</Text>
                <View
                  style={styles.poolBookingButton}

                >
                  <Ionicons
                    name="arrow-redo"
                    style={[styles.poolBookingButtonText]}
                  />
                </View>
              </View>
            </ImageBackground>
          </TouchableOpacity>

          <TouchableOpacity activeOpacity={0.7} onPress={() => navigate('ResortBooking')}>
            <ImageBackground
              style={styles.poolBG}
              source={require('../../assets/images/resort.jpg')}
            >
              {/* Black overlay with opacity */}
              <View style={styles.overlay}>
                <Text style={styles.poolBookingText}>Resort Booking</Text>
                <View
                  style={styles.poolBookingButton}

                >
                  <Ionicons
                    name="arrow-redo"
                    style={[styles.poolBookingButtonText]}
                  />
                </View>
              </View>
            </ImageBackground>
          </TouchableOpacity>



          {/* <ImageBackground
            style={styles.poolBG}
            source={require('../../assets/images/hotel.jpg')}
          >
            <View style={styles.overlay}>
              <Text style={styles.poolBookingText}>Hotel Booking</Text>
              <TouchableOpacity
                style={styles.poolBookingButton}
                onPress={() => navigation.navigate('HotelBooking')}
              >
                <Ionicons
                  name="arrow-redo"
                  style={[styles.poolBookingButtonText]}
                />
              </TouchableOpacity>
            </View>
          </ImageBackground> */}

          <TouchableOpacity activeOpacity={0.7} onPress={() => navigation.navigate('HotelBooking')}>
            <ImageBackground
              style={styles.poolBG}
              source={require('../../assets/images/hotel.jpg')}
            >
              {/* Black overlay with opacity */}
              <View style={styles.overlay}>
                <Text style={styles.poolBookingText}>Hotel Booking</Text>
                <View
                  style={styles.poolBookingButton}

                >
                  <Ionicons
                    name="arrow-redo"
                    style={[styles.poolBookingButtonText]}
                  />
                </View>
              </View>
            </ImageBackground>
          </TouchableOpacity>

        </View>
      </ScrollView>
      <CustomAlertModal
        visible={modalVisible}
        type={alertType}
        message={alertMessage}
        onClose={() => {
          setModalVisible(false)
          replace('AuthStack')
        }}
      />
    </SafeAreaView>
  );
}
