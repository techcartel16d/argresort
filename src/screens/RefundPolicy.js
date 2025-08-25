import {SafeAreaView, Text, View, ScrollView} from 'react-native';
import React from 'react';
import StatusBarPage from './StatusBarPage';
import {styles} from '../components/Style';
import HeaderCommon from './HeaderCommon';
import {COLORS} from '../theme/theme';

export default function RefundPolicy() {
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: COLORS.white}}>
      <StatusBarPage />
      <HeaderCommon headername="Refund Policy" />
      <ScrollView contentContainerStyle={styles.refundContainer}>
        <View style={styles.refundCard}>
          <Text style={styles.refundTitle}>Refund Policy</Text>
          <Text style={styles.refundText}>
            Your refund is important to us. This refund Policy explains how we
            collect, use, and protect your personal information.
          </Text>

          <Text style={styles.refundSectionTitle}>
            1. Information Collection
          </Text>
          <Text style={styles.refundText}>
            We collect information you provide when registering, using features
            of the app, or contacting support. This may include your name,
            email, mobile number, and usage data.
          </Text>

          <Text style={styles.refundSectionTitle}>2. Use of Information</Text>
          <Text style={styles.refundText}>
            We use your information to provide and improve our services,
            communicate with you, send updates, and personalize your experience.
          </Text>

          <Text style={styles.refundSectionTitle}>3. Data Security</Text>
          <Text style={styles.refundText}>
            We implement appropriate measures to protect your data from
            unauthorized access, alteration, disclosure, or destruction.
          </Text>

          <Text style={styles.refundSectionTitle}>4. Third-party Sharing</Text>
          <Text style={styles.refundText}>
            We do not sell or rent your data. We may share it with trusted
            third-party services only to the extent necessary for app
            functionality.
          </Text>

          <Text style={styles.refundSectionTitle}>
            5. Changes to This Policy
          </Text>
          <Text style={styles.refundText}>
            We may update our refund Policy from time to time. Changes will be
            posted within the app.
          </Text>

          <Text style={styles.refundSectionTitle}>6. Contact Us</Text>
          <Text style={styles.refundText}>
            If you have any questions or concerns regarding this policy, please
            contact us at support@example.com.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
