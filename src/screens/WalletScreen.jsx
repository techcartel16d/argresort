import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { screenHeight, screenWidth } from '../constants/Constant'
import HeaderCommon from './HeaderCommon'
import CustomButton from '../components/CustomButton'
import { RFValue } from 'react-native-responsive-fontsize'
import { useDispatch } from 'react-redux'
import { addWalletSlice, walletPaymentReponseSlice } from '../redux/HomeSlice'
import { navigate, replace } from '../constants/NavigationUtil'
import RazorpayCheckout from 'react-native-razorpay';
import StatusBarPage from './StatusBarPage'
import { getItem } from '../utils/mmkvStorage'
import { SafeAreaView } from 'react-native-safe-area-context'
import LinearGradient from 'react-native-linear-gradient'
import Icon from 'react-native-vector-icons/Ionicons'; // or any other icon set
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'; // or any other icon set
const WalletScreen = () => {
    const dispatch = useDispatch()
    const buttons = ["100", "150", "500", "1000"]
    const [amount, setAmount] = useState("100")
    const [loading, setLoading] = useState(false)
    const [wallet, setWallet] = useState(0)
    const [userInfo, setUserInfo] = useState(null)
    const getUser = () => {
        const user = getItem('user');
        console.log("user", user)
        console.log("user info get", user)
        setUserInfo(user)
        setWallet(user.wallet)
    }
    useEffect(() => {
        getUser()
    }, [])

    const addWallet = async () => {
        try {
            setLoading(true)
            const res = await dispatch(addWalletSlice({ amount })).unwrap()
            console.log(res)
            openRazorpayCheckout(res.order)
        } catch (error) {
            console.log("ERROR IN ADD WALLET ", error)
        } finally {
            setLoading(false)
        }
    }


    const openRazorpayCheckout = (order) => {
        console.log(order)

        const options = {
            description: 'Pool Ticket Booking',
            image: 'https://your-url.com/logo.png',
            currency: 'INR',
            key: order.key_id, // ✅ Razorpay Key from backend
            amount: order.amount, // ✅ in paise (₹650)
            name: 'ARG Resort',
            order_id: order.razorpay_order_id, // ✅ Razorpay Order ID from backend
            prefill: {
                contact: order.user_mobile, // ✅ user's mobile from backend
            },
            theme: {
                color: 'blue'
            }
        };


        RazorpayCheckout.open(options)
            .then((data) => {
                // Success callback
                successPayment(data.razorpay_payment_id, order)
                // console.log(`Success:`, data);
                replace('PaymentResponseScree', { data, amount: order.amount, mobile: order.user_mobile })
            })
            .catch((error) => {
                // ❌ Payment failed or cancelled
                console.warn(`Payment failed: ${error.code} | ${error.description}`);
                replace('PaymentResponseScree', { data: error, amount: order.amount, mobile: order.user_mobile })
                faildPayment(order.razorpay_order_id)

                // const paymentResponse = {
                //   razorpay_order_id: order.razorpay_order_id,
                //   razorpay_payment_id: '', // No payment ID on failure
                //   payment_status: 'failed' // ✅ fix spelling from 'faild'
                // };

                // try {
                //   const res = await dispatch(paymentResponseSlice(paymentResponse)).unwrap();
                //   console.log('Backend response on failure:', res);
                // } catch (err) {
                //   console.error('Error posting payment failure to backend:', err);
                // }
            });
    };





    // PAYMENT SUCCESS 
    const successPayment = async (paymentId, order) => {
        console.log("paymentId", paymentId)
        console.log("order", order)
        const paymentResponse = {
            razorpay_order_id: order.razorpay_order_id,
            razorpay_payment_id: paymentId,
            payment_status: 'success'

        }

        console.log("paymentResponse", paymentResponse)
        try {
            const res = await dispatch(walletPaymentReponseSlice(paymentResponse)).unwrap();
            console.log('Backend response on success:', res);

        } catch (err) {
            console.error('Error posting payment success to backend:', err);
        }
    }


    // FAILD PAYMENT RESPONSE
    const faildPayment = async (orderId) => {
        const paymentResponse = {
            razorpay_order_id: orderId,
            razorpay_payment_id: '', // No payment ID on failure
            payment_status: 'failed' // ✅ fix spelling from 'faild'
        };
        try {
            const res = await dispatch(walletPaymentReponseSlice(paymentResponse)).unwrap();
            console.log('Backend response on success:', res);
        } catch (err) {
            console.error('Error posting payment success to backend:', err);
        }
    }


    return (
        <SafeAreaView style={{ flex: 1, }}>
            <HeaderCommon headername={'Wallet'} />





            <View style={{
                gap: screenHeight * 2,
                paddingHorizontal: screenWidth * 2,
                paddingTop: screenHeight * 2,
                flex: 1

            }}>

                <LinearGradient
                    colors={['#0A0A23', '#0D0D3A']} // dark gradient
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={{
                         borderRadius: screenWidth * 2,
                    }}

                >
                    <View style={styles.card}>


                        {/* Balance */}
                        <View style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between'
                        }}>
                            <Text style={styles.balance}>Current Balance</Text>
                            <Text style={styles.balance}>₹{wallet || 0}</Text>
                        </View>

                        {/* Name + Card Number + Icon */}
                        <View style={styles.bottomRow}>
                            <View style={{
                                gap: screenHeight
                            }}>
                                <Text style={styles.name}>{userInfo && userInfo.name}</Text>
                                <View style={{
                                    flexDirection: 'row',
                                    gap: screenWidth * 1.5,
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    <MaterialIcons name="call" color={"#fff"} size={RFValue(14)} />
                                    <Text style={styles.cardNumber}>{userInfo && userInfo.mobile}</Text>
                                </View>
                            </View>
                            {/* <Icon name="wallet-outline" size={22} color="#fff" /> */}
                        </View>
                    </View>
                </LinearGradient>




                <View style={{
                }}>
                    <TextInput style={{
                        width: '100%',
                        height: screenHeight * 5,
                        backgroundColor: '#CBC3E3',
                        paddingHorizontal: screenWidth * 3,
                        borderRadius: screenWidth * 2,
                    }}
                        placeholder='Enter Amount'
                        value={amount}

                        onChangeText={(text) => setAmount(text)}

                    />
                </View>

                <View style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: screenWidth * 4,

                }}>
                    {
                        buttons.map((item, i) => {
                            return (
                                <TouchableOpacity onPress={() => setAmount(item)} style={{
                                    backgroundColor: amount == item ? '#7F00FF' : "#C3B1E1",
                                    paddingHorizontal: screenWidth * 5,
                                    paddingVertical: screenHeight,
                                    borderRadius: screenWidth * 2
                                }} key={`money${i}`}>
                                    <Text style={{ fontSize: RFValue(10), color: amount == item ? '#fff' : "#333", fontWeight: 'bold' }}>₹{item}</Text>
                                </TouchableOpacity>
                            )
                        })
                    }
                </View>



                <CustomButton isLoading={loading} onPress={addWallet} label={'Add Wallet'} />


                <TouchableOpacity onPress={() => navigate("WalletHistoryScreen")} style={{
                    backgroundColor: "#7F00FF",
                    paddingHorizontal: screenWidth * 4,
                    paddingVertical: screenHeight * 1.5,
                    borderRadius: screenWidth * 1.5,
                    width: '95%',
                    position: 'absolute',
                    bottom: screenHeight * 4,
                    alignSelf: 'center',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>
                    <Text style={{
                        fontWeight: 'bold',
                        fontSize: RFValue(12),
                        color: "#fff"
                    }}>View history</Text>
                </TouchableOpacity>
            </View>

        </SafeAreaView>
    )
}

export default WalletScreen

const styles = StyleSheet.create({
    card: {
       
        padding: 20,
        width: "100%",
        height: 160,
        justifyContent: 'space-between',
        shadowColor: '#000',
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    balance: {
        fontSize: RFValue(15),
        fontWeight: '700',
        color: '#fff',
    },
    bottomRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    name: {
        fontSize: RFValue(14),
        color: '#fff',
        marginBottom: 5,
    },
    cardNumber: {
        fontSize: RFValue(12),
        color: '#ccc',
        // letterSpacing: 2,
    },
})