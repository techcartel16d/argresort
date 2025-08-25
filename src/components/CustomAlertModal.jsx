import React from 'react';
import { View, Text, Modal, TouchableOpacity, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const alertColors = {
  success: { bg: '#E6F9EC', icon: 'checkmark-circle', iconColor: '#2ECC71' },
  error: { bg: '#FDEDEC', icon: 'close-circle', iconColor: '#E74C3C' },
  warning: { bg: '#FEF9E7', icon: 'warning', iconColor: '#F1C40F' },
};

export default function CustomAlertModal({ visible, type, message, onClose }) {
  const { bg, icon, iconColor } = alertColors[type] || alertColors.success;

  return (
    <Modal
      transparent
      animationType="fade"
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={[styles.container, { backgroundColor: bg }]}>
          <Ionicons name={icon} size={40} color={iconColor} style={{ marginBottom: 10 }} />
          <Text style={styles.message}>{message}</Text>
          <TouchableOpacity style={[styles.button, { backgroundColor: iconColor }]} onPress={onClose}>
            <Text style={styles.buttonText}>OK</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  container: {
    width: '80%',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
  },
  message: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 15,
    fontWeight: '500',
    color: '#333',
  },
  button: {
    paddingVertical: 8,
    paddingHorizontal: 25,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
