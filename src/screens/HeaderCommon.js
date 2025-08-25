import React from 'react';
import { Text, View, TouchableOpacity, Platform } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { styles } from '../components/Style';
import { goBack } from '../constants/NavigationUtil';
import { screenHeight, screenWidth } from '../constants/Constant';

const HeaderCommon = ({ headername }) => {
  return (
    <View style={[styles.headercommonbox, {
      width: "100%",
      // height: Platform.OS === 'android' ? screenHeight * 12 : '',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: screenWidth * 3,
      // borderBottomWidth: 1,
      // backgroundColor: '#fff',
      // paddingTop: Platform.OS === 'android' ? screenHeight * 3 : 0,
      // paddingBottom: screenHeight * 2,
      // marginTop: Platform.OS === 'android' ? screenHeight * 3 : 0
    }]}>
      <View style={styles.headercommonAlign}>
        <TouchableOpacity onPress={() => goBack()}>
          <Ionicons name="arrow-undo" style={styles.headercommonIcon} />
        </TouchableOpacity>
        <Text style={styles.headercommonText}>{headername}</Text>
        {/* <Text></Text> */}
      </View>
    </View>
  );
};

export default HeaderCommon;
