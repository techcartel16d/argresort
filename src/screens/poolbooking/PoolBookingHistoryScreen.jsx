import {
    ScrollView,
    StyleSheet,
    Text,
    View,
    FlatList,
    RefreshControl,
    Touchable,
    TouchableOpacity
} from 'react-native';
import React, { useEffect, useState, useCallback } from 'react';
import HeaderCommon from '../HeaderCommon';
import StatusBarPage from '../StatusBarPage';
import { styles } from '../../components/Style';
import { useDispatch } from 'react-redux';
import { getBookingHistorySlice } from '../../redux/HomeSlice';
import moment from 'moment';
import { screenHeight, screenWidth } from '../../constants/Constant';
import { RFValue } from 'react-native-responsive-fontsize';
import { navigate } from '../../constants/NavigationUtil';
import { NotFound } from '../../utils/NotFoundImage';
import { SafeAreaView } from 'react-native-safe-area-context';

const PoolBookingHistoryScreen = () => {
    const dispatch = useDispatch();
    const [history, setHistory] = useState([]);
    const [refreshing, setRefreshing] = useState(false);

    const getHistory = async () => {
        try {
            const res = await dispatch(getBookingHistorySlice()).unwrap();
            setHistory(res.data || []);
            console.log(res.data)
        } catch (error) {
            console.log('ERROR IN GET HISTORY ', error);
        }
    };

    useEffect(() => {
        getHistory();
    }, []);

    const onRefresh = useCallback(async () => {
        setRefreshing(true);
        await getHistory();
        setRefreshing(false);
    }, []);

    const renderItem = ({ item }) => {
        let bg = ''
        bg = item.payment_status === "pending" ? "orange" : item.payment_status === 'success' ? 'green' : item.payment_status === 'failed' ? 'red' : ''


        const scheduleTime = `${item.schedule?.start_time || ''} - ${item.schedule?.end_time || ''}`;
        const formattedDate = moment(item.date).format('DD MMM YYYY');

        return (
            <TouchableOpacity onPress={() => navigate("PoolBookingDetailsByIdScreen", { id: item.id })} style={[styles.myBookingPage, { borderRadius: screenWidth }]}>
                <Text style={styles.myBookingText}>Pool Booking</Text>

                <View style={styles.myBookingBox}>
                    <Text style={styles.myBookingLeft}>Booking ID</Text>
                    <Text style={styles.myBookingRight}>#{item.id}</Text>
                </View>

                <View style={styles.myBookingBrder} />

                <View style={styles.myBookingBox}>
                    <Text style={styles.myBookingLeft}>Date & Time</Text>
                    <Text style={styles.myBookingRight}>{formattedDate} | {scheduleTime}</Text>
                </View>

                <View style={styles.myBookingBrder} />

                <View style={styles.myBookingBox}>
                    <Text style={styles.myBookingLeft}>Bill</Text>
                    <Text style={styles.myBookingRight}>{item.amount} ₹</Text>
                </View>

                <View style={styles.myBookingBrder} />

                <View style={styles.myBookingBox}>
                    <Text style={styles.myBookingLeft}>Status</Text>
                    <View style={{
                        backgroundColor: bg,
                        paddingHorizontal: screenWidth * 3,
                        paddingVertical: screenHeight * 0.6,
                        borderRadius: screenWidth * 2
                    }}>

                        <Text style={[styles.myBookingRight, { color: '#fff', fontSize: RFValue(10), fontWeight: 'bold' }]}>
                            {item.payment_status}
                        </Text>
                    </View>
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <HeaderCommon headername="My Booking" />
            {
                history.length > 0 ? (
                    <FlatList
                        data={history}
                        keyExtractor={(item) => item.id.toString()}
                        renderItem={renderItem}
                        refreshControl={
                            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                        }
                        contentContainerStyle={{ paddingBottom: screenHeight * 10 }}
                    />
                ) : (
                    <NotFound text={'Booking not found'} />
                )

            }

        </SafeAreaView>
    );
};

export default PoolBookingHistoryScreen;
