


import {
    Text,
    View,
    ScrollView,
    ActivityIndicator,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import StatusBarPage from '../StatusBarPage';
import HeaderCommon from '../HeaderCommon';
import { styles } from '../../components/Style';
import { COLORS } from '../../theme/theme';
import moment from 'moment';
import { useDispatch } from 'react-redux';
import { getBookingDetailsByIdSlice } from '../../redux/HomeSlice';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function PoolBookingDetailsByIdScreen({ route }) {
    const dispatch = useDispatch()
    const [booking, setBooking] = useState(null)

    const { id } = route.params; // booking object passed from previous screen
    // console.log("id", id)

    const getBookingOrderDetailsFetchById = async () => {

        try {
            const res = await dispatch(getBookingDetailsByIdSlice(id)).unwrap();
            console.log("response", res)
            setBooking(res.data)
        } catch (error) {
            console.log("ERROR IN REPSONSE", error)
        }



    }

    useEffect(() => {
        getBookingOrderDetailsFetchById()
    }, [id])


    //   return

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.white }}>
            <HeaderCommon headername="Pool Booking Details" />
            <ScrollView contentContainerStyle={styles.viewPoolContainer}>
                {
                    booking ? (
                        <View style={styles.viewPBSection}>

                            {/* Booking Details */}
                            <Text style={styles.viewPBHeading}>Booking Details</Text>
                            <View style={styles.viewPBDBorder} />

                            <View style={styles.viewPBDetailBox}>
                                <View>
                                    <Text style={styles.viewPBDHead}>Booking ID</Text>
                                    <Text style={styles.viewPBDTitle}>#{booking.booking_number}</Text>
                                </View>
                                <View>
                                    <Text style={styles.viewPBDHead}>Guest</Text>
                                    <Text style={styles.viewPBDTitle}>
                                        {Number(booking.no_of_adult) + Number(booking.no_of_child)}
                                    </Text>
                                </View>
                            </View>

                            <View style={[styles.viewPBDetailBox, { marginTop: 10 }]}>
                                <View>
                                    <Text style={styles.viewPBDHead}>Date</Text>
                                    <Text style={styles.viewPBDTitle}>
                                        {moment(booking.date).format('DD MMM, YYYY')}
                                    </Text>
                                </View>
                                <View>
                                    <Text style={styles.viewPBDHead}>Time</Text>
                                    <Text style={styles.viewPBDTitle}>
                                        {booking.schedule?.start_time} To {booking.schedule?.end_time}
                                    </Text>
                                </View>
                            </View>

                            <View style={styles.viewPBDBorder} />

                            {/* Pool Info */}
                            <Text style={styles.viewPBHeading}>Pool Details</Text>
                            <View style={styles.viewPBDetailBox}>
                                <View>
                                    <Text style={styles.viewPBDHead}>Pool Name</Text>
                                    <Text style={styles.viewPBDTitle}>{booking.pool?.title}</Text>
                                </View>
                                <View>
                                    <Text style={styles.viewPBDHead}>Location</Text>
                                    <Text style={styles.viewPBDTitle}>{booking.pool?.location}</Text>
                                </View>
                            </View>

                            <View style={styles.viewPBDBorder} />

                            {/* Price */}
                            <Text style={styles.viewPBHeading}>Price Details</Text>
                            <View style={styles.viewPBDetailBox}>
                                <View>
                                    <Text style={styles.viewPBDHead}>Total</Text>
                                </View>
                                <View>
                                    <Text style={styles.viewPBDHead}>₹ {booking.amount}</Text>
                                </View>
                            </View>

                            <View style={styles.viewPBDBorder} />

                            {/* Payment Status */}
                            <Text style={styles.viewPBHeading}>Payment Status</Text>
                            <Text
                                style={[
                                    styles.viewPBDTitle,
                                    {
                                        color:
                                            booking.payment_status === 'success'
                                                ? 'green'
                                                : 'orange',
                                        marginTop: 5,
                                    },
                                ]}
                            >
                                {booking.payment_status}
                            </Text>

                            <View style={styles.viewPBDBorder} />

                            {/* Cancellation Policy */}
                            <Text style={styles.viewPBHeading}>Cancellation Policy</Text>
                            <Text style={styles.viewPBDDesc}>
                                Full refund will not be provided if canceled within 15 minutes of
                                the booking time.
                            </Text>

                            <View style={styles.viewPBDBorder} />

                            {/* Terms & Conditions */}
                            <Text style={styles.viewPBHeading}>Terms & Conditions</Text>
                            <Text style={styles.viewPBDDesc}>
                                By Selecting "Agree and Continue", I agree to our{' '}
                                <Text
                                    style={[styles.viewPBDDesc, { color: 'blue' }]}
                                    onPress={() => {
                                        // handle Terms press
                                    }}
                                >
                                    Terms of Services
                                </Text>
                                , and acknowledge the{' '}
                                <Text
                                    style={[styles.viewPBDDesc, { color: 'blue' }]}
                                    onPress={() => {
                                        // handle Privacy Policy press
                                    }}
                                >
                                    Privacy Policy
                                </Text>
                                .
                            </Text>
                        </View>
                    ) : (
                        <View style={{
                            flex: 1,
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>

                            <ActivityIndicator size={'small'} color="blue" />
                        </View>
                    )
                }
            </ScrollView>
        </SafeAreaView>
    );
}
