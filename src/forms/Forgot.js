import {
  View,
  Text,
  Image,
  StatusBar,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from 'react-native';
import React, { useState } from 'react';
import Ionicons from 'react-native-vector-icons/Ionicons';
import CustomButton from '../components/CustomButton';
import InputField from '../components/InputField';
import { COLORS } from '../theme/theme';
import { screenWidth } from '../constants/Constant';
import { goBack, navigate } from '../constants/NavigationUtil';
import { useDispatch } from 'react-redux';
import { getOtpForgotPasswordSlice, verifyForgotPasswordSlice } from '../redux/AuthSlice';
import { showErrorToast, showSuccessToast } from '../utils/toastUtils';
import StatusBarPage from '../screens/StatusBarPage';
import AuthHeader from '../components/AuthHeader';

export default function Forgot() {
  const [mobile, setMobile] = useState(null)
  const [otp, setOtp] = useState(null)
  const dispatch = useDispatch()
  const sendOtpForgotPass = async () => {
    try {
      const res = await dispatch(getOtpForgotPasswordSlice({ mobile })).unwrap()
      if (res.status_code == 200) {
        console.log("response regis", res)
        showSuccessToast(res.message)
      } else {
        console.log("response error", res)
        showErrorToast(res.message)
      }
    } catch (error) {
      console.log("error in register api ", error)

    }
  }
  const verifyOtp = async () => {
    const verifyOtpData = {
      mobile,
      otp
    }
    try {
      const res = await dispatch(verifyForgotPasswordSlice(verifyOtpData)).unwrap()
      if (res.status_code == 200) {
        console.log("response regis", res)
        showSuccessToast(res.message)
      // navigate('updateForgotPasswordScreen', { mobile })
      navigate('UpdateForgotPasswordScreen',{mobile})
      } else {
        console.log("response error", res)
        showErrorToast(res.message)
      }
    } catch (error) {
      console.log("error in register api ", error)

    }
  }
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <AuthHeader title={'Forgot Password'} />
      {/* <StatusBarPage /> */}
      <View style={styles.container}>
        {/* <Image
          source={require('../../assets/images/city.png')}
          style={styles.mainhomebtmimage}
        /> */}
        {/* <StatusBar backgroundColor={COLORS.white} barStyle="dark-content" /> */}

        <ScrollView contentContainerStyle={styles.scrollView}>
          {/* <View style={styles.logoContainer}>
            <TouchableOpacity onPress={() => goBack()}>
              <Ionicons name="arrow-undo-sharp" style={styles.backBtn} />
            </TouchableOpacity>
            <Text style={styles.logoTitle}>
              We’ve sent you an OTP — enter it to proceed.
            </Text>
          </View> */}
          <View style={styles.formContainer}>
            <InputField
              label={'Enter Mobile'}
              icon={
                <Ionicons
                  name="call-outline"
                  size={23}
                  color={COLORS.blue}
                  style={styles.icon}
                />
              }

              onChangeText={(text) => setMobile(text)}
              keyboardType="numeric"
              maxLength={10}
            />
            <InputField
              label={'Enter OTP'}
              isSecure={true}
              icon={
                <Ionicons
                  name="chatbubble-ellipses-outline"
                  size={22}
                  color={COLORS.blue}
                  style={styles.icon}
                />
              }
              fieldButtonLabel={'Send OTP ?'}
              keyboardType="numeric"
              fieldButtonFunction={() => {
                sendOtpForgotPass()
              }}
              onChangeText={(text) => setOtp(text)}
              maxLength={6}
            />
            {/* <View style={styles.timeOtpBox}>
              <View>
                <Text style={styles.rtimesText}>00:60 Seconds</Text>
              </View>
            </View> */}
            <View style={styles.buttonContainer}>
              <CustomButton onPress={() => verifyOtp()} label={'Submit'} />
            </View>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    position: 'relative',
  },
  mainhomebtmimage: {
    position: 'absolute',
    bottom: 0,
    width: 400,
    height: 121,
    alignSelf: 'center',
    opacity: 0.8,
  },
  backBtn: {
    fontSize: 20,
    alignSelf: 'flex-start',
    marginLeft: 20,
    marginVertical: 10,
  },
  scrollView: {
    flexGrow: 1,
    // justifyContent: 'center',
  },
  logoContainer: {
    // marginBottom: 10,
    // marginLeft: 25,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    width: '100%',
    gap: screenWidth * 3
  },
  logoImage: {
    width: 150,
    height: 150,
  },
  formContainer: {
    padding: 5,
    marginVertical: 10,
    marginHorizontal: 15,
    borderRadius: 10,
    width: '90%', // You can adjust the width as needed
    alignSelf: 'center',
  },
  icon: {
    marginRight: 5,
  },
  buttonContainer: {
    marginBottom: 20,
    marginTop: 10,
  },
  logoTitle: {
    color: COLORS.black,
    fontSize: 16,
    fontFamily: 'Dosis-Medium',
  },
  registerContainer: {
    flexDirection: 'column',
    justifyContent: 'center',
    marginHorizontal: 20,
    alignItems: 'center',
  },
  registerText: {
    color: COLORS.blue,
    fontSize: 14,
    fontFamily: 'Dosis-Medium',
    textAlign: 'center',
    marginBottom: 10,
  },
  timeOtpBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  rtimesText: {
    fontFamily: 'Dosis-Medium',
    fontSize: 14,
    color: COLORS.black,
  },
  resendOtpText: {
    fontFamily: 'Dosis-Medium',
    fontSize: 14,
    color: COLORS.darkblue,
  },
  editProfileIcon: {
    color: COLORS.black,
    fontSize: 22,
  },
});
