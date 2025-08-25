import React from 'react';
import {
  Text,
  View,
  ScrollView,
  SafeAreaView,
  Image,
  TouchableOpacity,
} from 'react-native';
import { COLORS } from '../theme/theme';
import { styles } from '../components/Style';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons';
import navigationStrings from '../constants/navigationStrings';
import StatusBarPage from './StatusBarPage';

export default function Referral({ navigation }) {
  return (
    <>
      <StatusBarPage />
      <SafeAreaView style={{ flex: 1, position: 'relative' }}>
        <LinearGradient
          colors={['#141215', '#320e0e', '#141215']}
          style={[styles.gradient, { paddingBottom: 10 }]}
        >
          <View style={styles.WPDHeader}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Ionicons name="arrow-undo-outline" style={styles.WPDMainIcon} />
            </TouchableOpacity>
            <TouchableOpacity>
              <Ionicons name="heart-outline" style={styles.WPDMainIcon} />
            </TouchableOpacity>
          </View>
          <ScrollView contentContainerStyle={styles.container}>
            <View style={styles.formHeader}>
              <Text style={styles.ReferralHeading}>Referral & Rewards</Text>
            </View>
            <View style={styles.refferalTotalBox}>
              <Text style={styles.ReferralTotalText}>₹ 7000</Text>
              <Text style={styles.ReferralTotalDesc}>total rewards</Text>
            </View>
            <View style={styles.refferalTopBanner}>
              <Image
                source={require('../../assets/referralbanner.png')}
                style={styles.referralBannerImage}
              />
            </View>
            <View>
              <Text style={styles.ReferralTopMessage}>
                Invite a friend and earn up to ₹ 300/- on every referral.
              </Text>
            </View>
          </ScrollView>
          <View style={styles.referralBottom}>
            <View style={styles.referralWorkBox}>
              <Text style={styles.ReferralWorkText}>How It's Work</Text>
            </View>
            <View style={styles.referBtmSection}>
              <View style={styles.referBtmLeft}>
                <Image
                  source={require('../../assets/invitefriends.png')}
                  style={styles.referralImage}
                />
              </View>
              <View style={styles.referBtmRight}>
                <Text style={styles.referBtmRightHeading}>
                  invite your friends
                </Text>
                <Text style={styles.referBtmRightContent}>
                  Share your link with your friends to register.
                </Text>
              </View>
            </View>
            <View style={styles.referralBorder} />
            <View style={styles.referBtmSection}>
              <View style={styles.referBtmLeft}>
                <Image
                  source={require('../../assets/rewards.png')}
                  style={styles.referralImage}
                />
              </View>
              <View style={styles.referBtmRight}>
                <Text style={styles.referBtmRightHeading}>
                  get your rewards
                </Text>
                <Text style={styles.referBtmRightContent}>
                  Both of you get a reward up to ₹ 300 each. When your friend
                  reaches milestone.
                </Text>
              </View>
            </View>
            <View style={styles.referralBorder} />
            <View style={styles.referralLinkMain}>
              <Text style={styles.referralLinkMainHeading}>
                your referral link
              </Text>
              <View style={styles.referralLinkBox}>
                <View style={styles.referralLinkBoxLeft}>
                  <Ionicons name="link-sharp" style={styles.referralLinkIcon} />
                  <Text style={styles.referralLinkText}>SAND8000</Text>
                </View>
                <TouchableOpacity style={styles.referralLinkBoxRight}>
                  <Text style={styles.referralCopyLinkText}>share link</Text>
                </TouchableOpacity>
              </View>
            </View>
            <View>
              <TouchableOpacity
                onPress={() =>
                  navigation.navigate(navigationStrings.REFERRALLIST)
                }
              >
                <Text style={styles.referredListBtn}>Referred & Rewards</Text>
              </TouchableOpacity>
            </View>
          </View>
        </LinearGradient>
      </SafeAreaView>
    </>
  );
}
