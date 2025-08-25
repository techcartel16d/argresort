import {Text, TouchableOpacity} from 'react-native';
import React from 'react';
import {ActivityIndicator} from 'react-native-paper';
import {COLORS} from '../theme/theme';

export default function CustomButton({label, onPress, isLoading}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        backgroundColor: COLORS.blue,
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 50,
      }}>
      {!!isLoading ? (
        <ActivityIndicator size="small" color="#fefefe" />
      ) : (
        <Text
          style={{
            textAlign: 'center',
            fontSize: 15,
            color: '#fff',
            fontFamily: 'WorkSans-Bold',
            textTransform: 'uppercase',
          }}>
          {label}
        </Text>
      )}
    </TouchableOpacity>
  );
}
