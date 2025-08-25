import {
  FlatList,
  StyleSheet,
  Text,
  View,
  ActivityIndicator,
  RefreshControl
} from 'react-native'
import React, { useEffect, useState, useCallback } from 'react'
import HeaderCommon from './HeaderCommon'
import { useDispatch } from 'react-redux'
import { walletHistorySlice } from '../redux/HomeSlice'
import { screenHeight, screenWidth } from '../constants/Constant'
import moment from 'moment'
import { RFValue } from 'react-native-responsive-fontsize'
import StatusBarPage from './StatusBarPage'
import { SafeAreaView } from 'react-native-safe-area-context'

const WalletHistoryScreen = () => {
  const dispatch = useDispatch()
  const [loading, setLoading] = useState(false) // For initial loading
  const [refreshing, setRefreshing] = useState(false) // For pull-to-refresh
  const [walletHistory, setWalletHistory] = useState([])

  const getWalletHistory = async (isRefreshing = false) => {
    try {
      if (isRefreshing) {
        setRefreshing(true)
      } else {
        setLoading(true)
      }

      const res = await dispatch(walletHistorySlice()).unwrap()
      if (res.status_code == 200) {
        setWalletHistory(res.data)
      } else {
        console.log("Wallet history error response:", res)
      }
    } catch (error) {
      console.log("ERROR IN WALLET HISTORY GET", error)
    } finally {
      if (isRefreshing) {
        setRefreshing(false)
      } else {
        setLoading(false)
      }
    }
  }

  useEffect(() => {
    getWalletHistory()
  }, [])

  const onRefresh = useCallback(() => {
    getWalletHistory(true)
  }, [])

  const renderItem = ({ item }) => (
    <View style={styles.walletHistoryCard}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Text style={styles.amountText}>
          ₹{item.amount}
        </Text>
        <Text style={[
          styles.statusText,
          { color: item.payment_status === 'success' ? 'green' : 'orange' }
        ]}>
          {item.payment_status}
        </Text>
      </View>
      <Text style={styles.typeText}>{item.transaction_type.replace(/_/g, ' ')}</Text>
      <Text style={styles.dateText}>
        {moment(item.created_at).format('DD MMM YYYY, hh:mm A')}
      </Text>
    </View>
  )

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <HeaderCommon headername={'Wallet History'} />
      <View style={styles.container}>
        {loading ? (
          <ActivityIndicator size="large" color="#000" style={{ marginTop: 20 }} />
        ) : (
          <FlatList
            data={walletHistory}
            keyExtractor={(item) => `${item.id}-wallethistory`}
            renderItem={renderItem}
            contentContainerStyle={{ paddingHorizontal: screenWidth * 2, paddingVertical: 10,gap:screenHeight * 2  }}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
            ListEmptyComponent={
              !loading && (
                <Text style={{ textAlign: 'center', marginTop: 20 }}>
                  No Transactions Found
                </Text>
              )
            }
          />
        )}
      </View>
    </SafeAreaView>
  )
}

export default WalletHistoryScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8'
  },
  walletHistoryCard: {
    width: '100%',
    backgroundColor: '#fff',
    padding: screenWidth * 4,
    borderRadius: screenWidth * 0.04, // fixed radius (earlier too large)
    borderRadius:screenWidth * 2
  },
  amountText: {
    fontSize: RFValue(13),
    fontWeight: 'bold'
  },
  statusText: {
    fontSize: RFValue(10),
    fontWeight: '600',
    textTransform: 'capitalize'
  },
  typeText: {
    fontSize: RFValue(10),
    color: '#555',

    marginTop: screenHeight * 0.005
  },
  dateText: {
    fontSize: RFValue(9),
    color: '#999',
    marginTop: screenHeight * 0.002
  }
})
