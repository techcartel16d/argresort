import React from 'react';
import { View, Text, TouchableOpacity, TextInput } from 'react-native';
import { COLORS } from '../theme/theme';
import { screenHeight } from '../constants/Constant';

export default function InputField({
  secureTextEntry,
  label,
  icon,
  keyboardType,
  fieldButtonLabel,
  fieldButtonFunction,
  onChangeText,
  onBlur,
  isSecure,
  maxLength,
  value,
  disable

}) {
  return (
    <View
      style={{
        flexDirection: 'row',
        backgroundColor: '#f1f3fc',

        paddingHorizontal: 10,
        marginBottom: 10,
        borderRadius: 5,
        alignItems: 'center',
        borderWidth: 0.5,
        borderColor: "#d2d2d2"
      }}>
      {icon}

      <TextInput
        placeholder={label}
        placeholderTextColor={COLORS.black}
        keyboardType={keyboardType}
        value={value}
        disable={disable}
        style={{
          flex: 1,
          paddingVertical: 0,
          color: COLORS.black,
          fontFamily: 'WorkSans-Regular',
          fontSize: 14,
          height: '100%',
          // backgroundColor: 'red',
          paddingVertical: screenHeight * 1.4,
        }}

        onChangeText={onChangeText}
        onBlur={onBlur}
        maxLength={maxLength}
        secureTextEntry={secureTextEntry}
        autoCapitalize='none'
      />

      <TouchableOpacity onPress={fieldButtonFunction}>
        <Text style={{ color: COLORS.darkred, fontFamily: 'WorkSans-Medium' }}>
          {fieldButtonLabel}
        </Text>
      </TouchableOpacity>
    </View>
  );
}
