import {
  View,
  Text,
  Image,
  StatusBar,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import React from 'react';
import Ionicons from 'react-native-vector-icons/Ionicons';
import CustomButton from '../components/CustomButton';
import InputField from '../components/InputField';
import { COLORS } from '../theme/theme';
import AuthHeader from '../components/AuthHeader';

export default function ResetPassword() {
  return (
    <View style={styles.container}>
      <AuthHeader title={"Reset Password"} />
      {/* <Image
        source={require('../../assets/images/city.png')}
        style={styles.mainhomebtmimage}
      /> */}
      <ScrollView contentContainerStyle={styles.scrollView}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-undo-sharp" style={styles.backBtn} />
        </TouchableOpacity>
        <View style={styles.logoContainer}>
          <Text style={styles.logoTitle}>
            Enter the OTP sent to your mobile to reset your password.
          </Text>
        </View>
        <View style={styles.formContainer}>
          <InputField
            label={'New Password'}
            icon={
              <Ionicons
                name="lock-closed-outline"
                size={23}
                color={COLORS.blue}
                style={styles.icon}
              />
            }
            keyboardType="numeric"
            maxLength={4}
          />
          <InputField
            label={'Confirm Password'}
            isSecure={true}
            icon={
              <Ionicons
                name="lock-closed-outline"
                size={22}
                color={COLORS.blue}
                style={styles.icon}
              />
            }
            keyboardType="numeric"
            maxLength={4}
          />
          <View style={styles.buttonContainer}>
            <CustomButton label={'Save Now'} />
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
