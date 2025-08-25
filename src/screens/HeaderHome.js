import React, { useCallback, useState } from 'react';
import {
  Text,
  View,
  TouchableOpacity,
  Animated,
  Share,
  Image,
  Platform,
  SafeAreaView,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { COLORS } from '../theme/theme';
import { styles } from '../components/Style';
import navigationStrings from '../constants/navigationStrings';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { navigate } from '../constants/NavigationUtil';
import { getItem } from '../utils/mmkvStorage';
import { screenHeight, screenWidth } from '../constants/Constant';
import HeaderCommon from './HeaderCommon';

const Header = ({ name, mobile, helpLine, walletMoney }) => {
  const navigation = useNavigation();
  const [userInfo, setUserInfo] = useState(null)
  useFocusEffect(
    useCallback(() => {
      const user = getItem('user')
      setUserInfo(user)
    }, [])
  )

  const referMessage = `Hey! 👋  
I’m using this amazing app.  
Download it now and use my referral code: **ABC123** 🎁  

👉 Download here: https://play.google.com/store/apps/details?id=com.yourapp`;


  const handleShare = async () => {
    try {
      const result = await Share.share({
        message: referMessage,
      });
      if (result.action === Share.sharedAction) {
        if (result.activityType) {
          console.log('Shared with activity:', result.activityType);
        } else {
          console.log('Shared successfully');
        }
      } else if (result.action === Share.dismissedAction) {
        console.log('Share dismissed');
      }
    } catch (error) {
      console.error(error.message);
    }
  };

  return (
    <>
      <View style={{
        width: "100%",
        // height: Platform.OS === 'android' ? screenHeight * 10 : '',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: screenWidth * 2,
        // borderBottomWidth: 1,
        backgroundColor: '#fff',
        // paddingTop: Platform.OS === 'android' ? screenHeight * 5 : 0,
        marginBottom: screenHeight * 2,
      }}>
        <View style={{ paddingTop: screenHeight }}>
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: screenWidth * 2
          }}>
            <TouchableOpacity onPress={() => navigate("UserProfileScreen")}>

              <Image style={{
                width: screenWidth * 10,
                height: screenWidth * 10,
                borderRadius: screenWidth * 2
              }} source={require('../../assets/invitefriends.png')} />
            </TouchableOpacity>
            <View>

              <Text style={styles.headerTextHome}>{userInfo && userInfo.name || ''}</Text>
              <Text style={styles.headerMobileText}>{userInfo && userInfo.mobile || ''}</Text>
            </View>

          </View>
        </View>
        <Animated.View>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <TouchableOpacity
              style={{
                borderColor: COLORS.graywhite,
                borderWidth: 1,
                padding: 5,
                marginRight: 5,
                borderRadius: 20,
              }}
              onPress={handleShare}
            >
              <Ionicons name="share-social-outline" style={[styles.rightIcon]} />
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                borderColor: COLORS.graywhite,
                borderWidth: 1,
                padding: 5,
                borderRadius: 20,
              }}
              onPress={() => {
                navigate(navigationStrings.NOTIFICAIONS);
              }}
            >
              <Ionicons name="notifications-outline" style={[styles.rightIcon]} />
            </TouchableOpacity>
          </View>
        </Animated.View>
      </View>
    </>
  );
};

export default Header;
