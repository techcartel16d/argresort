import {
  View,
  Text,
  Image,
  StatusBar,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import React, { useState } from 'react';
import Ionicons from 'react-native-vector-icons/Ionicons';
import CustomButton from '../components/CustomButton';
import InputField from '../components/InputField';
import { COLORS } from '../theme/theme';
import { useNavigation } from '@react-navigation/native';
import { HomeScreen } from '../screens';
import navigationStrings from '../constants/navigationStrings';
import { navigate, resetAndNavigate } from '../constants/NavigationUtil';
import { useDispatch } from 'react-redux';
import { LoginSlice } from '../redux/AuthSlice';
import { screenWidth } from '../constants/Constant';
import { showErrorToast, showSuccessToast } from '../utils/toastUtils';
import { setItem } from '../utils/mmkvStorage';

export default function Login() {
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false)

  const dispatch = useDispatch();

  const handleLogin = async () => {
    if (mobile == '' || password == '') return Alert.alert('Please fill input field');

    const userData = {
      mobile,
      pin: password,
    };

    try {

      setLoading(true)
      const res = await dispatch(LoginSlice(userData)).unwrap();
      // console.log("res===> ", res)
      if (res.status_code == 200) {
        setMobile('');
        setPassword('');
        showSuccessToast(res.message, 'Login successfully');
        setItem('token', res.token)
        setItem('user', res.data)
        // console.log('Login successfully');
        resetAndNavigate('TabRoutes')
      } else {
        // console.log('Error in response=====>', res);
        showErrorToast(res.message, );
      }


    } catch (error) {
      console.log('ERROR IN LOGIN SCREEN');
    } finally {
      setLoading(false)
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={COLORS.white} barStyle="dark-content" />
      {/* <Image
        source={require('../../assets/images/city.png')}
        style={styles.mainhomebtmimage}
      /> */}
      <ScrollView contentContainerStyle={styles.scrollView}>
        <View style={styles.logoContainer}>
          <Image
            source={require('../../assets/arg_logo.png')}
            style={[styles.logoImage, { tintColor: "black" }]}
          />
        </View>
        <View style={styles.formContainer}>
          <InputField
            label={'Enter Mobile No.'}
            value={mobile}
            onChangeText={text => setMobile(text)}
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
          />
          <InputField
            label={'Enter PIN'}
            isSecure={true}
            value={password}
            onChangeText={text => setPassword(text)}
            icon={
              <Ionicons
                name="lock-open-outline"
                size={22}
                color={COLORS.blue}
                style={styles.icon}
              />
            }
            fieldButtonLabel={'Forgot ?'}
            keyboardType="numeric"
            fieldButtonFunction={() => {
              navigate('ForgotScreen');
            }}
          />
          <View style={styles.buttonContainer}>
            <CustomButton isLoading={loading} label={'Login'} onPress={() => handleLogin()} />
          </View>
          <View style={styles.registerContainer}>
            <Text style={styles.registerText}>
              new to app then register first to use app !
            </Text>
            <CustomButton
              onPress={() => navigate('RegisterScreen')}
              label={'Register'}
            />
          </View>
        </View>
      </ScrollView>
    </View>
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
  scrollView: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 10,
  },
  logoImage: {

    resizeMode: 'contain'
  },
  formContainer: {
    padding: 5,
    marginVertical: 10,
    marginHorizontal: 15,
    borderRadius: 10,
    width: '90%', // You can adjust the width as needed
  },
  icon: {
    marginRight: 5,
  },
  buttonContainer: {
    marginBottom: 20,
    marginTop: 10,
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
