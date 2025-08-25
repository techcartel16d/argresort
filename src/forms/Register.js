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
import { screenHeight, screenWidth } from '../constants/Constant';
import { goBack, navigate } from '../constants/NavigationUtil';
import { useDispatch } from 'react-redux';
import { RegisterSlice } from '../redux/AuthSlice';
import { showErrorToast, showSuccessToast } from '../utils/toastUtils';
import AuthHeader from '../components/AuthHeader';
import { RFValue } from 'react-native-responsive-fontsize';

export default function Register() {
  const dispatch = useDispatch()
  const [mobile, setMobile] = useState('')
  const [loading, setLoading] = useState(false)

  const handleRegister = async () => {
    if (!mobile) return showErrorToast("mobile number requird")
    try {
      setLoading(true)
      const res = await dispatch(RegisterSlice({ mobile })).unwrap()
      if (res.status_code == 200) {
        // console.log("response regis", res)
        showSuccessToast(res.message)
        navigate('OtpScreen', { mobile })
      } else {
        console.log("response error", res)
        showErrorToast(res.errors)
      }
    } catch (error) {
      console.log("error in register api ", error)

    } finally {
      setLoading(false)
    }
  }



  return (
    <SafeAreaView style={{ flex: 1 }}>
      {/* <View style={styles.logoContainer}>
        <TouchableOpacity onPress={() => goBack()}>
          <Ionicons name="arrow-undo-sharp" style={styles.backBtn} />
          <Text style={{ fontSize: screenWidth * 3.2, fontWeight: 'bold', }}>
            Register
          </Text>
        </TouchableOpacity>

      </View> */}
      <AuthHeader title="Register" />


      <View style={styles.container}>
        {/* <StatusBar backgroundColor={COLORS.white} barStyle="dark-content" /> */}
        {/* <Image
          source={require('../../assets/bottom_bg.jpg')}
          style={styles.mainhomebtmimage}
        /> */}
        <ScrollView contentContainerStyle={styles.scrollView}>

          <View style={{
            padding: screenWidth * 3
          }}>

            <Text style={{ fontSize: RFValue(14), fontWeight: 'bold', textAlign: 'center' }}>
              Create an account !
            </Text>
          </View>
          <View style={styles.formContainer}>
            <InputField
              label={'Mobile Number'}
              icon={
                <Ionicons
                  name="call-outline"
                  size={23}
                  color={COLORS.blue}
                  style={styles.icon}

                />

              }
              keyboardType="numeric"
              maxLength={10}
              onChangeText={(text) => setMobile(text)}
            />

            <View style={styles.buttonContainer}>
              <CustomButton isLoading={loading} onPress={handleRegister} label={'Register'} />
            </View>

            {/* <View style={styles.registerContainer}>
            <Text style={styles.registerText}>
              new to app then register first to use app !
            </Text>
            <CustomButton label={'Register'} />
          </View> */}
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
    bottom: -40,
    width: '100%',
    height: screenHeight * 8,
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
    // alignItems: 'center',
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: screenWidth * 3,
    gap: screenWidth * 3
  },
  logoImage: {
    width: 150,
    height: 150,
  },
  formContainer: {
    padding: 5,
    // marginVertical: 10,
    // marginHorizontal: 15,
    paddingHorizontal: screenWidth * 4,
    borderRadius: 10,
    alignSelf: 'center',
    width: '100%',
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
    marginLeft: 25,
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
