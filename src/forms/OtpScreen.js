import {
  View,
  Text,
  Image,
  StatusBar,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import React, { useState } from 'react';
import Ionicons from 'react-native-vector-icons/Ionicons';
import CustomButton from '../components/CustomButton';
import InputField from '../components/InputField';
import { COLORS } from '../theme/theme';
import { useDispatch } from 'react-redux';
import { RegisterVerifyOtp } from '../api/AuthProvider';
import { goBack, navigate } from '../constants/NavigationUtil';
import { screenWidth } from '../constants/Constant';
import { RegisterVerifyOtpSlice } from '../redux/AuthSlice';
import { showErrorToast, showSuccessToast } from '../utils/toastUtils';
import AuthHeader from '../components/AuthHeader';

export default function OtpScreen({ route }) {
  // console.log("routes", route)
  const { mobile } = route.params
  const dispatch = useDispatch()
  const [otp, setOtp] = useState('')
  const [loading, setLoading] = useState(false)


  const handleOtpVerify = async () => {

    const verifyOtpData = {
      mobile,
      otp
    }
    try {
      setLoading(true)
      const res = await dispatch(RegisterVerifyOtpSlice(verifyOtpData)).unwrap();
      if (res.status_code == 200) {
        // console.log("response==>", res)
        showSuccessToast(res.message)
        navigate("CreateNewPassword", verifyOtpData)

      } else {
        showErrorToast(res.message)
        // console.log("reponse errr", res)
      }
    } catch (error) {
      console.log("ERROR IN VERIFY OTP ", error)
    } finally {
      setLoading(false)
    }
  }
  return (
    <>
      {/* <StatusBar backgroundColor={COLORS.white} barStyle="dark-content" /> */}
      <SafeAreaView style={[styles.container, { flex: 1 }]}>
        <AuthHeader title={"OTP"} />
        {/* <Image
          source={require('../../assets/images/city.png')}
          style={styles.mainhomebtmimage}
        /> */}
        <ScrollView contentContainerStyle={styles.scrollView}>
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'flex-start',
            gap: screenWidth * 3

          }}>
            <TouchableOpacity onPress={() => goBack()}>
              <Ionicons name="arrow-undo-sharp" style={styles.backBtn} />
            </TouchableOpacity>
            <View>
              <Text style={{ fontWeight: 'bold' }}>
                We’ve sent you  an OTP — enter it to proceed.
              </Text>
            </View>
          </View>

          <Text style={{ fontWeight: 'bold', textAlign: 'center' }}>
            +91-{mobile}
          </Text>
          <View style={styles.formContainer}>
            <InputField
              label={'Enter OTP'}
              icon={
                <Ionicons
                  name="chatbubble-ellipses-outline"
                  size={23}
                  color={COLORS.blue}
                  style={styles.icon}
                />



              }
              onChangeText={setOtp}
              keyboardType="numeric"
              maxLength={10}
            />
            <View style={styles.buttonContainer}>
              <CustomButton isLoading={loading} label={'Submit'} onPress={handleOtpVerify} />
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </>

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
    marginBottom: 10,
    marginLeft: 25,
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
});
