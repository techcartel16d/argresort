import React, { useCallback, useState } from 'react';
import {
  Dimensions,
  View,
  ScrollView,
  TouchableOpacity,
  Text,
  Image,
  Linking,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import HeaderCommon from './HeaderCommon';
import { COLORS } from '../theme/theme';
import { styles } from '../components/Style';
import CustomButton from '../components/CustomButton';
import navigationStrings from '../constants/navigationStrings';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import StatusBarPage from './StatusBarPage';
import LinearGradient from 'react-native-linear-gradient';
import { useDispatch } from 'react-redux';
import { logoutSlice } from '../redux/HomeSlice';
import { getItem, removeItem } from '../utils/mmkvStorage';
import { navigate, replace } from '../constants/NavigationUtil';
import { RFValue } from 'react-native-responsive-fontsize';
import { screenHeight } from '../constants/Constant';
import { showSuccessToast } from '../utils/toastUtils';
import { SafeAreaView } from 'react-native-safe-area-context';

const stats = [
  { label: 'Location', value: 'SGNR' },
  { label: 'City', value: 'SGNR' },
  { label: 'Members', value: '4' },
];

const CARD_WIDTH = Math.min(Dimensions.get('screen').width * 0.75, 400);

// social links
const socialMediaData = [
  { platform: 'youtube', url: 'https://www.youtube.com/' },
  { platform: 'twitter', url: 'https://twitter.com/' },
  { platform: 'instagram', url: 'https://www.instagram.com/' },
  { platform: 'linkedin-square', url: 'https://www.linkedin.com/' },
  { platform: 'facebook-square', url: 'https://www.facebook.com/' },
];

export default function More() {
  const [user, setUser] = useState(null)

  const getUser = () => {
    const user = getItem('user');
    console.log("user info get", user)
    setUser(user)
  }

  const dispatch = useDispatch()
  const navigation = useNavigation();
  // Function to handle onPress action
  const handleSocialMediaPress = url => {
    Linking.openURL(url);
  };


  useFocusEffect(
    useCallback(() => {
      getUser()
    }, []))

  const [loading, setLoading] = useState(false)
  const handleLogout = async () => {
    try {
      setLoading(true)
      const res = await dispatch(logoutSlice()).unwrap()
      console.log("reponse", res)
      removeItem('token')
      removeItem('user')
      replace("AuthStack")
      showSuccessToast(res.message, 'logout successfully');

    } catch (error) {
      console.log("ERROR IN LOGOUT API", error)
    } finally {
      setLoading(false)
    }
  }

  // Function to map platform name to corresponding style
  const getPlatformStyle = platform => {
    switch (platform) {
      case 'youtube':
        return styles.profileYTColor;
      case 'twitter':
        return styles.profileTweetColor;
      case 'instagram':
        return styles.profileInstaColor;
      case 'linkedin-square':
        return styles.profileLinkedColor;
      case 'facebook-square':
        return styles.profileFacebookColor;
      default:
        return null;
    }
  };

  return (
    <>
      <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
        <HeaderCommon headername="More" />
        <LinearGradient
          colors={['#fefefe', '#FFEDD5', '#fbddb5']}
          style={[styles.gradient, { paddingBottom: 0 }]}
        >
          <ScrollView>
            <View style={styles.morePage}>
              <View style={styles.moreProfile}>
                <View style={styles.moreProfileLeft}>
                  <Image
                    source={require('../../assets/icons/user_icon.png')}
                    style={styles.moreProfileImage}
                  />
                </View>
                <View style={styles.moreProfileRight}>
                  <Text style={styles.moreProfileName}>{user && user?.name}</Text>
                  <Text style={styles.moreProfilePhone}>{user && user?.mobile}</Text>
                  <TouchableOpacity
                    onPress={() =>
                      navigation.navigate(navigationStrings.EDITPROFILE)
                    }
                  >
                    <Text style={styles.moreEditProfile}>Edit Profile</Text>
                  </TouchableOpacity>
                </View>
              </View>
              <View style={styles.moreProfileAsset}>
                {/* <TouchableOpacity style={styles.moreProfileSection}>
                  <Image
                    source={require('../../assets/member.jpg')}
                    style={[styles.moreJsonIcon]}
                  />
                  <Text style={styles.moreOrderHeading}>My Orders</Text>
                </TouchableOpacity> */}


                {/* <TouchableOpacity
                  style={[styles.moreProfileSection, { gap: screenHeight }]}
                  onPress={() =>
                    navigation.navigate(navigationStrings.REFERRAL)
                  }
                >
                  <FontAwesome6 name="indian-rupee-sign" size={RFValue(28)} color={"#fff"} />
                  <Text style={[styles.moreOrderHeading, { color: "#fff" }]}>Refer & Earn</Text>
                </TouchableOpacity> */}

                <TouchableOpacity onPress={() => navigate("WalletScreen")} style={[styles.moreProfileSection, { gap: screenHeight }]}>
                  <Ionicons

                    name={'wallet'}
                    size={RFValue(30)}
                    color={"#fff"}
                  />
                  <Text style={[styles.moreOrderHeading, { color: "#fff" }]}>My Wallet</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.moreMenuBox}>
                <Text style={styles.moreMenuHeading}>More Tools</Text>
                <View style={{ marginTop: 10 }}>
                  {/* <TouchableOpacity style={styles.moreMenuList}>
                    <View style={styles.moreMenuListLeft}>
                      <Ionicons
                        name="alert-circle-outline"
                        style={styles.moreMenuListLeftIcon}
                      />
                      <Text style={styles.moreMenuText}>membership</Text>
                    </View>
                    <View>
                      <Ionicons
                        name="arrow-redo-sharp"
                        style={styles.moreMenuListRightIcon}
                      />
                    </View>
                  </TouchableOpacity> */}

                  <View style={styles.morePageBorder} />
                  {/* <TouchableOpacity
                    style={styles.moreMenuList}
                    onPress={() =>
                      navigation.navigate(navigationStrings.REFERRAL)
                    }
                  >
                    <View style={styles.moreMenuListLeft}>
                      <Ionicons
                        name="share-social-outline"
                        style={[
                          styles.moreMenuListLeftIcon,
                          { color: COLORS.red },
                        ]}
                      />
                      <Text style={styles.moreMenuText}>invite friends</Text>
                    </View>
                    <View>
                      <Ionicons
                        name="arrow-redo-sharp"
                        style={styles.moreMenuListRightIcon}
                      />
                    </View>
                  </TouchableOpacity> */}
                  <View style={styles.morePageBorder} />

                  <TouchableOpacity
                    style={styles.moreMenuList}
                    onPress={() =>
                      navigation.navigate(navigationStrings.SOCIALMEDIA)
                    }
                  >
                    <View style={styles.moreMenuListLeft}>
                      <Ionicons
                        name="share-outline"
                        style={[
                          styles.moreMenuListLeftIcon,
                          { color: COLORS.blue },
                        ]}
                      />
                      <Text style={styles.moreMenuText}>Social Media</Text>
                    </View>
                    <View>
                      <Ionicons
                        name="arrow-redo-sharp"
                        style={styles.moreMenuListRightIcon}
                      />
                    </View>
                  </TouchableOpacity>


                  <View style={styles.morePageBorder} />
                  <TouchableOpacity
                    style={styles.moreMenuList}
                    onPress={() =>
                      navigation.navigate(navigationStrings.TERMSCONDITIONS)
                    }
                  >
                    <View style={styles.moreMenuListLeft}>
                      <Ionicons
                        name="information-circle-outline"
                        style={[
                          styles.moreMenuListLeftIcon,
                          { color: COLORS.blue },
                        ]}
                      />
                      <Text style={styles.moreMenuText}>
                        Terms & Conditions
                      </Text>
                    </View>
                    <View>
                      <Ionicons
                        name="arrow-redo-sharp"
                        style={styles.moreMenuListRightIcon}
                      />
                    </View>
                  </TouchableOpacity>
                  <View style={styles.morePageBorder} />
                  <TouchableOpacity
                    style={styles.moreMenuList}
                    onPress={() =>
                      navigation.navigate(navigationStrings.PRIVACYPOLICY)
                    }
                  >
                    <View style={styles.moreMenuListLeft}>
                      <Ionicons
                        name="shield-checkmark-outline"
                        style={[
                          styles.moreMenuListLeftIcon,
                          { color: COLORS.blue },
                        ]}
                      />
                      <Text style={styles.moreMenuText}>Privacy Policy</Text>
                    </View>
                    <View>
                      <Ionicons
                        name="arrow-redo-sharp"
                        style={styles.moreMenuListRightIcon}
                      />
                    </View>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.moreMenuList}
                    onPress={() => navigate("HelpAndSupportScreen")}
                  >
                    <View style={styles.moreMenuListLeft}>
                      <Ionicons
                        name="shield-checkmark-outline"
                        style={[
                          styles.moreMenuListLeftIcon,
                          { color: COLORS.blue },
                        ]}
                      />
                      <Text style={styles.moreMenuText}>Help & Support</Text>
                    </View>
                    <View>
                      <Ionicons
                        name="arrow-redo-sharp"
                        style={styles.moreMenuListRightIcon}
                      />
                    </View>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
            <View style={{ marginHorizontal: 15, marginTop: 15 }}>
              <CustomButton isLoading={loading} onPress={handleLogout} label="Logout" />
            </View>
            <View>
              <TouchableOpacity>
                <Text style={styles.moredesignedheading}>
                  Designed & Developed by ❤️ TechCartel
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </LinearGradient>
      </SafeAreaView>
    </>
  );
}
