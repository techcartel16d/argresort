import {
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
    FlatList,
    RefreshControl,
    ActivityIndicator
} from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { getPoolSlice } from '../../redux/HomeSlice';
import { screenHeight, screenWidth } from '../../constants/Constant';
import { RFValue } from 'react-native-responsive-fontsize';
import { navigate } from '../../constants/NavigationUtil';
import StatusBarPage from '../StatusBarPage';
import HeaderCommon from '../HeaderCommon';
import { SafeAreaView } from 'react-native-safe-area-context';

const PoolScreen = () => {
    const dispatch = useDispatch();
    const [pools, setPools] = useState([]);
    const [loading, setLoading] = useState(false);      // ⬅️ for initial loading
    const [refreshing, setRefreshing] = useState(false); // ⬅️ for pull to refresh

    const getPools = async (isRefreshing = false) => {
        try {
            if (isRefreshing) {
                setRefreshing(true);
            } else {
                setLoading(true);
            }

            const res = await dispatch(getPoolSlice()).unwrap();
            if (res.status_code == 200) {
                setPools(res.pools);
                // console.log("response", res);
            } else {
                console.log("error in response", res);
            }
        } catch (error) {
            console.log("API Error", error);
        } finally {
            if (isRefreshing) {
                setRefreshing(false);
            } else {
                setLoading(false);
            }
        }
    };

    const onRefresh = useCallback(() => {
        getPools(true);
    }, []);

    useEffect(() => {
        getPools();
    }, []);

    const renderPoolCard = ({ item: pool }) => (
        <View style={styles.card}>
            <Image
                source={{ uri: pool.image_url }}
                style={styles.image}
                resizeMode="cover"
            />
            <View style={styles.cardContent}>
                <Text style={styles.title}>{pool.title}</Text>
                <Text style={styles.description}>{pool.description}</Text>
                <View style={styles.buttonRow}>
                    <TouchableOpacity
                        onPress={() => navigate('PoolBooking', { pool })}
                        style={styles.button}
                    >
                        <Text style={styles.buttonText}>Book</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
            <HeaderCommon headername={'Pool Booking'} />

            <View style={{
                alignItems: 'center',
                justifyContent: 'center',
                padding: screenWidth * 3
            }}>
                <Text style={{
                    fontWeight: 'bold',
                    fontSize: RFValue(14)
                }}>Pool Booking</Text>
            </View>

            {loading ? (
                // Loader when first fetching data
                <ActivityIndicator size="large" color="#000" style={{ marginTop: 30 }} />
            ) : (
                <FlatList
                    data={pools}
                    renderItem={renderPoolCard}
                    keyExtractor={(item) => item.id.toString()}
                    contentContainerStyle={{
                        paddingBottom: screenHeight * 0.1,
                        paddingHorizontal: screenWidth * 3
                    }}
                    refreshControl={
                        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                    }
                    ListEmptyComponent={
                        !loading && (
                            <Text style={{ textAlign: 'center', marginTop: 20 }}>
                                No Pools Found
                            </Text>
                        )
                    }
                />
            )}
        </SafeAreaView>
    );
};

export default PoolScreen;

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        borderRadius: 8,
        overflow: 'hidden',
        marginBottom: 20,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
        borderWidth: 1,
        borderColor: '#d2d2d2'
    },
    image: {
        height: screenHeight * 18,
        width: '100%',
        backgroundColor: '#eee'
    },
    cardContent: {
        padding: screenWidth * 3,
    },
    title: {
        fontSize: RFValue(14),
        fontWeight: '700',
        marginBottom: screenHeight * 2,
    },
    description: {
        fontSize: RFValue(12),
        color: '#555',
        marginBottom: screenHeight * 2,
    },
    buttonRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    button: {
        backgroundColor: '#000',
        paddingVertical: screenHeight * 1,
        paddingHorizontal: screenWidth * 2,
        borderRadius: screenWidth * 1,
        width: "100%",
        alignItems: 'center',
        justifyContent: 'center'
    },
    buttonText: {
        color: '#fff',
        fontWeight: '600'
    }
});
