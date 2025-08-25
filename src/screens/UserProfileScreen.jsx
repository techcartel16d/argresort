import { StyleSheet, Text, View, ActivityIndicator, ScrollView, Image, TouchableOpacity } from 'react-native'
import React, { useState, useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { getUserProfileSlice } from '../redux/UserSlice'
import { COLORS } from '../theme/theme' // if you have a theme file
import HeaderCommon from './HeaderCommon'
import { screenHeight, screenWidth } from '../constants/Constant'
import MaterialIcons from "react-native-vector-icons/MaterialIcons"
import { RFValue } from 'react-native-responsive-fontsize'
import CustomButton from '../components/CustomButton'
import { navigate } from '../constants/NavigationUtil'
import { SafeAreaView } from 'react-native-safe-area-context'

const UserProfileScreen = () => {
  const dispatch = useDispatch();
  const [loadUserProfile, setLoadUserProfile] = useState(false);
  const [userData, setUserData] = useState(null);

  const getUserProfile = async () => {
    setLoadUserProfile(true);
    try {
      const res = await dispatch(getUserProfileSlice()).unwrap();
      console.log("resp", res);

      if (res.status_code === 200) {
        setUserData(res.data);
      }
    } catch (error) {
      console.log("ERROR IN FETCH USER PROFILE", error);
    } finally {
      setLoadUserProfile(false);
    }
  };

  useEffect(() => {
    getUserProfile();
  }, []);

  if (loadUserProfile) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color={COLORS.primary || "blue"} />
      </View>
    );
  }

  // if (!userData) {
  //   return (
  //     <View style={styles.container}>
  //       <Text style={styles.emptyText}>No user data found</Text>
  //     </View>
  //   );
  // }

  return (
    <SafeAreaView style={{ backgroundColor: '#fff', flex: 1 }}>
      <HeaderCommon headername={"User Details"} />
      {
        userData ? (
          <ScrollView>
            <View style={styles.userImgBox}>
              <MaterialIcons size={RFValue(80)} name={'account-circle'} />
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', }}>

                <MaterialIcons color={'green'} size={RFValue(14)} name={'check-circle'} />
                <Text style={{ color: 'green', fontSize: RFValue(10) }}> {userData.status == 1 ? 'Active' : 'Inactive'}</Text>
              </View>

            </View>

            <View style={styles.userInfoBox}>
              <Text style={styles.userInfoText1}>Name</Text>
              <Text style={styles.userInfoText2}>{userData.name}</Text>
            </View>
            <View style={styles.userInfoBox}>
              <Text style={styles.userInfoText1}>Email</Text>
              <Text style={styles.userInfoText2}>{userData.email}</Text>
            </View>
            <View style={styles.userInfoBox}>
              <Text style={styles.userInfoText1}>Mobile</Text>
              <Text style={styles.userInfoText2}>{userData.mobile}</Text>
            </View>
            <View style={styles.userInfoBox}>
              <Text style={styles.userInfoText1}>Date of Birth</Text>
              <Text style={styles.userInfoText2}>{userData.date_of_birth}</Text>
            </View>
            <View style={styles.userInfoBox}>
              <Text style={styles.userInfoText1}>State</Text>
              <Text style={styles.userInfoText2}>{userData.state}</Text>
            </View>
            <View style={styles.userInfoBox}>
              <Text style={styles.userInfoText1}>Wallet Balance</Text>
              <Text style={styles.userInfoText2}>₹{userData.wallet}</Text>
            </View>

            <View style={{ marginVertical: screenHeight * 2, paddingHorizontal: screenWidth * 3 }}>

              <CustomButton
                label={'Edit Profile'}
                onPress={() => navigate("EditProfile")}
              />
            </View>
          </ScrollView>
        ) : (
          <View style={styles.container}>
            <Text style={styles.emptyText}>No user data found</Text>
          </View>
        )

      }


    </SafeAreaView>
  );
};

export default UserProfileScreen;

const styles = StyleSheet.create({

  userImgBox: {
    width: '100%',
    height: screenHeight * 15,
    backgroundColor: '#eee',
    alignItems: 'center',
    justifyContent: 'center',

  },
  userInfoBox: {
    padding: screenWidth * 3,
    borderBottomWidth: 1,
    borderBottomColor: '#0393F0',
    gap: screenHeight * 0.5
  },
  userInfoText1: {
    fontSize: RFValue(10),
    color: 'gray'
  },
  userInfoText2: {
    fontSize: RFValue(12),
    color: 'gray',
    fontWeight: 'semibold'
  },
  loaderContainer:{
    flex:1,
    alignItems:'center',
    justifyContent:'center'
  }
});
