import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Linking, // <-- ADD THIS
} from 'react-native';
import React, { useEffect, useState } from 'react';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { COLORS } from '../theme/theme';
import StatusBarPage from './StatusBarPage';
import HeaderCommon from './HeaderCommon';
import { styles } from '../components/Style';
import { useDispatch } from 'react-redux';
import { getSocialMediaLinksSlice } from '../redux/HomeSlice';
import { SafeAreaView } from 'react-native-safe-area-context';



export default function SocialMedia() {
  const dispatch = useDispatch()
  const [links, setLinks] = useState(null)

  const getSocialMediaLinks = async () => {
    try {
      const res = await dispatch(getSocialMediaLinksSlice()).unwrap();
      console.log("response", res)
      setLinks(res.data)
    } catch (error) {
      console.log("ERROR IN FETCH SOCIAL MEDIA LINKS")
    }
  }


  useEffect(() => {
    getSocialMediaLinks()
  }, [])


  const socialPlatforms = [
    {
      name: 'Facebook',
      icon: 'logo-facebook',
      backgroundColor: COLORS.facebookcolor,
      textColor: COLORS.white,
      link: links ? links?.fb : ''
    },
    {
      name: 'Instagram',
      icon: 'logo-instagram',
      backgroundColor: '#E1306C',
      textColor: COLORS.white,
      link: links ? links?.insta : ''
    },
    {
      name: 'YouTube',
      icon: 'logo-youtube',
      backgroundColor: '#FF0000',
      textColor: COLORS.white,
      link: links ? links?.yt : ''
    },
    // {
    //   name: 'LinkedIn',
    //   icon: 'logo-linkedin',
    //   backgroundColor: '#0077B5',
    //   textColor: COLORS.white,
    //   link: links ? links?.linkdin : ''
    // },
  ];

  // Function to open link
  const openLink = (url) => {
    if (url) {
      Linking.openURL(url).catch((err) =>
        console.error('Failed to open URL:', err)
      );
    } else {
      console.log('No link available');
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.white }}>
      <HeaderCommon headername="Social Media" />
      <ScrollView contentContainerStyle={styles.socialMediaContainer}>
        {socialPlatforms.map((platform, index) => (
          <TouchableOpacity
            onPress={() => openLink(platform.link)} // <-- ADD THIS
            key={index}
            style={[
              styles.socialMediaBox,
              { backgroundColor: platform.backgroundColor },
            ]}
          >
            <View
              style={[
                styles.SMOne,
                { backgroundColor: platform.backgroundColor },
              ]}
            >
              <Ionicons
                name={platform.icon}
                style={[styles.socialMediaIcon, { color: platform.textColor }]}
              />
            </View>
            <View>
              <Text
                style={[styles.socialMediaText, { color: platform.textColor }]}
              >
                {platform.name}
              </Text>
            </View>
            {/* <TouchableOpacity
              style={[
                styles.SMThree,
                { backgroundColor: platform.backgroundColor },
              ]}
            >
              <Ionicons
                name="log-in"
                style={[styles.socialMediaIcon, { color: platform.textColor }]}
              />
            </TouchableOpacity> */}
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
