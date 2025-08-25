import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { screenHeight, screenWidth } from '../constants/Constant'
import Ionicons from 'react-native-vector-icons/Ionicons'
import { RFValue } from 'react-native-responsive-fontsize'
import { goBack } from '../constants/NavigationUtil'

const AuthHeader = ({ title }) => {
    return (
        <View style={styles.authHeader}>
            <TouchableOpacity onPress={()=> goBack()}>

                <Ionicons size={RFValue(16)} name="arrow-undo-sharp" style={styles.backBtn} />
            </TouchableOpacity>
            <Text>{title}</Text>
        </View>
    )
}

export default AuthHeader

const styles = StyleSheet.create({
    authHeader: {
        width: '100%',
        height: screenHeight * 10,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start',
        paddingTop: screenHeight * 5,
        paddingHorizontal: screenWidth * 4,
        gap: screenWidth * 2
    }
})