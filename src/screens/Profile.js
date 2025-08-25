import {
  SafeAreaView,
  Image,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import React from 'react';
import StatusBarPage from './StatusBarPage';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {COLORS} from '../theme/theme';
import {styles} from '../components/Style';
import {useNavigation} from '@react-navigation/native';

const sections = [
  {
    title: 'Edit Profile',
    icon: 'person-outline',
    onClick: 'EditProfile',
  },
  {
    title: 'Privacy Policy',
    icon: 'lock-closed-outline',
    onClick: 'PrivacyPolicy',
  },
  {
    title: 'Refund Policy',
    icon: 'shield-checkmark-outline',
    onClick: 'RefundPolicy',
  },
  {
    title: 'Terms & Conditions',
    icon: 'document-text-outline',
    onClick: 'TermsConditions',
  },
  {
    title: 'Help Center',
    icon: 'help-circle-outline',
    onClick: 'HelpCenter',
  },
];

export default function Profile() {
  const navigation = useNavigation();
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: COLORS.white}}>
      <StatusBarPage />
      <ScrollView style={{flex: 1}}>
        <View style={styles.profileContainer}>
          <Image
            source={require('../../assets/images/logo.png')} // Replace with your image URL
            style={styles.profileImage}
          />
          <Text style={styles.nameText}>Sandeep Gahlot</Text>
        </View>
        <View>
          {sections.map((section, index) => (
            <View key={index} style={styles.profileSectionBox}>
              <View style={styles.profileSectionLeft}>
                <Ionicons name={section.icon} style={styles.profileLeftIcon} />
                <Text style={styles.profileLeftTitle}>{section.title}</Text>
              </View>
              <TouchableOpacity
                onPress={() => {
                  if (section.onClick) {
                    navigation.navigate(section.onClick);
                  }
                }}>
                <Ionicons
                  name="chevron-forward"
                  style={styles.profileLeftIcon}
                />
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
