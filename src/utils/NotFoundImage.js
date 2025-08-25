import { Image, StyleSheet, Text, View } from "react-native"
import { screenHeight, screenWidth } from "../constants/Constant"
import { RFValue } from "react-native-responsive-fontsize"

const NotFound = ({text}) => {

    return (
        <View style={{
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
            gap:screenHeight
        }}>

            <View style={styles.notfoundImgBox}>
                <Image style={styles.notFoundImg} source={require('../../assets/icons/not_found.png')} />
            </View>
            <Text style={{fontSize:RFValue(14), fontWeight:'bold'}}>{text}</Text>
        </View>
    )
}


const styles = StyleSheet.create({
    notfoundImgBox: {
        width: screenWidth * 20,
        height: screenWidth * 20,

    },
    notFoundImg: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover'
    }
})

export {
    NotFound
}

