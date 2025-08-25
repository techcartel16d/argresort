import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { replace } from '../constants/NavigationUtil';

const PaymentResponseScreen = ({ route, navigation }) => {
  const { data, amount, mobile } = route.params;

  const isSuccess = data?.razorpay_payment_id && data?.razorpay_order_id;

  return (
    <View style={styles.container}>
      <Image
        source={
         isSuccess
            ? require('../../assets/payment_success.jpg') // Add success image to assets
            : require('../../assets/payment_faild.jpg') // Add failure 
        }
        style={styles.image}
        resizeMode="contain"
      />

      <Text style={styles.title}>
        {isSuccess ? 'Payment successful!' : 'Payment failed'}
      </Text>

      <Text style={styles.subtitle}>
        {isSuccess
          ? 'We have received your pool booking request.'
          : "Something went wrong, we couldn't process your request."}
      </Text>

      {isSuccess && (
        <View style={styles.detailBox}>
          <Text style={styles.detailItem}>
            <Text style={styles.label}>Amount Paid: </Text> ₹{(amount / 100)}
          </Text>
          <Text style={styles.detailItem}>
            <Text style={styles.label}>Mobile: </Text> {mobile}
          </Text>
          <Text style={styles.detailItem}>
            <Text style={styles.label}>Order ID: </Text> {data.razorpay_order_id}
          </Text>
        </View>
      )}

      <TouchableOpacity
        style={[styles.button, { backgroundColor: isSuccess ? '#0038FF' : '#FF3B3B' }]}
        onPress={() => {
          if (isSuccess) {
            replace('TabRoutes');
          } else {
            navigation.goBack();
          }
        }}
      >
        <Text style={styles.buttonText}>
          {isSuccess ? 'Back to home' : 'Retry payment'}
        </Text>
      </TouchableOpacity>

      {/* {!isSuccess && (
        <View style={styles.supportSection}>
          <Text style={styles.supportLabel}>Support</Text>
          <View style={styles.supportRow}>
            <Text style={styles.supportItem}>📞 Call</Text>
            <Text style={styles.supportItem}>💬 WhatsApp</Text>
            <Text style={styles.supportItem}>📧 Mail</Text>
          </View>
        </View>
      )} */}
    </View>
  );
};

export default PaymentResponseScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: 200,
    height: 200,
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 16,
  },
  detailBox: {
    backgroundColor: '#F4F7FF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
    width: '100%',
  },
  detailItem: {
    fontSize: 15,
    color: '#333',
    marginBottom: 6,
  },
  label: {
    fontWeight: '600',
    color: '#000',
  },
  button: {
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 100,
    marginBottom: 30,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  supportSection: {
    alignItems: 'center',
  },
  supportLabel: {
    fontSize: 14,
    color: '#999',
    marginBottom: 10,
  },
  supportRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 20,
  },
  supportItem: {
    fontSize: 14,
    color: '#333',
  },
});
