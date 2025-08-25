import { Image, StyleSheet, Text, TouchableOpacity, View, Linking, Alert } from 'react-native'
import React, { useEffect, useState } from 'react'
import HeaderCommon from './HeaderCommon'
import { useDispatch } from 'react-redux'
import { getHelpAndSupportSlice } from '../redux/HomeSlice'
import { screenHeight, screenWidth } from '../constants/Constant'
import { RFValue } from 'react-native-responsive-fontsize'
import LinearGradient from 'react-native-linear-gradient'
import Ionicons from "react-native-vector-icons/Ionicons"
import StatusBarPage from './StatusBarPage'
import { showErrorToast } from '../utils/toastUtils'
import { SafeAreaView } from 'react-native-safe-area-context'

const HelpAndSupportScreen = () => {
    const dispatch = useDispatch()
    const [helpSupportData, setHelpSupportData] = useState(null)

    const getHelpAndSupport = async () => {
        try {
            const res = await dispatch(getHelpAndSupportSlice()).unwrap()
            if (res.status_code == 200) {
                console.log("response help and support", res)
                setHelpSupportData(res.data)
            } else {
                console.log("response error else part help and support", res)
            }
        } catch (error) {
            console.log("ERROR IN FETCHING HELP AND SUPPORT", error)
        }
    }

    useEffect(() => {
        getHelpAndSupport()
    }, [])

    // 🔗 handle open links
    const openWhatsApp = (number) => {
        const url = `whatsapp://send?phone=${number}`
        Linking.canOpenURL(url)
            .then((supported) => {
                if (!supported) {
                    showErrorToast('WhatsApp not installed')
                } else {
                    return Linking.openURL(url);
                }
            })
            .catch((err) => showErrorToast("Error opening WhatsApp", err));
    };

    const openEmail = (email) => {
        const url = `mailto:${email}`
        Linking.openURL(url).catch((err) => console.error("Error opening Email", err));
    };

    const openCall = (number) => {
        const url = `tel:${number}`
        Linking.openURL(url).catch((err) => console.error("Error opening Dialer", err));
    };

    return (
        <SafeAreaView style={styles.container}>
            <HeaderCommon headername="Help & Support" />
            <View style={{
                alignItems: 'center',
                justifyContent: 'center',
                padding: screenWidth * 4
            }}>
                <Image source={require('../../assets/icons/help_support.png')} />
            </View>
            {helpSupportData ? (
                <View style={styles.card}>

                    {/* WhatsApp */}
                    <LinearGradient
                        colors={['#FF512F', '#F09819']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={{ borderRadius: screenWidth * 2 }}
                    >
                        <TouchableOpacity
                            onPress={() => openWhatsApp(helpSupportData.whatsapp_number)}
                            style={styles.item}
                        >
                            <View style={styles.iconWrap}>
                                <Ionicons name="logo-whatsapp" size={RFValue(22)} color="#fff" />
                            </View>
                            <Text style={styles.value}>{helpSupportData.whatsapp_number}</Text>
                        </TouchableOpacity>
                    </LinearGradient>

                    {/* Email */}
                    <LinearGradient
                        colors={['#FF512F', '#F09819']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={{ borderRadius: screenWidth * 2 }}
                    >
                        <TouchableOpacity
                            onPress={() => openEmail(helpSupportData.gmail)}
                            style={styles.item}
                        >
                            <View style={styles.iconWrap}>
                                <Ionicons name="mail-outline" size={RFValue(22)} color="#fff" />
                            </View>
                            <Text style={styles.value}>{helpSupportData.gmail}</Text>
                        </TouchableOpacity>
                    </LinearGradient>

                    {/* Call */}
                    <LinearGradient
                        colors={['#FF512F', '#F09819']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={{ borderRadius: screenWidth * 2 }}
                    >
                        <TouchableOpacity
                            onPress={() => openCall(helpSupportData.calling_number)}
                            style={styles.item}
                        >
                            <View style={styles.iconWrap}>
                                <Ionicons name="call-outline" size={RFValue(22)} color="#fff" />
                            </View>
                            <Text style={styles.value}>{helpSupportData.calling_number}</Text>
                        </TouchableOpacity>
                    </LinearGradient>

                </View>
            ) : (
                <Text style={styles.loading}>Loading...</Text>
            )}
        </SafeAreaView>
    )
}

export default HelpAndSupportScreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    card: {
        backgroundColor: '#f8f9fa',
        borderRadius: 10,
        padding: 16,
        marginTop: 20,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 4,
        elevation: 3,
        gap: screenHeight * 1.3
    },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: screenHeight * 5,
        paddingHorizontal: screenWidth * 3
    },
    iconWrap: {
        padding: screenWidth * 1.5,
        borderRadius: screenWidth * 4
    },
    value: {
        fontSize: RFValue(12),
        color: '#fff',
        fontWeight: 'bold'
    },
    loading: {
        marginTop: 20,
        textAlign: 'center',
        fontSize: 16,
        color: 'gray',
    },
})
