import React, { useState } from 'react';
import {
  Text,
  View,
  ScrollView,
  SafeAreaView,
  Image,
  TouchableOpacity,
} from 'react-native';
import { COLORS } from '../theme/theme';
import { styles } from '../components/Style';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons';
import navigationStrings from '../constants/navigationStrings';
import AntDesign from 'react-native-vector-icons/AntDesign';
import StatusBarPage from './StatusBarPage';

export default function ReferralList({ navigation }) {
  const [referralList, setReferralList] = useState([
    {
      title: 'Sandeep Gahlot',
      email: 'erlucky040@gmail.com',
      earning: '60',
      registered: '25',
      cashback: '88',
      purchasing: '510',
      image: require('../../assets/member.jpg'), // Update image path
    },
    {
      title: 'Rohit Kumar Yadav',
      email: 'rkumaryadav008@gmail.com',
      earning: '120',
      registered: '20',
      cashback: '80',
      purchasing: '110',
      image: require('../../assets/member.jpg'), // Update image path
    },
  ]);

  const [expandedId, setExpandedId] = useState(null);
  const toggleAccordion = id => {
    setExpandedId(expandedId === id ? null : id);
  };
  return (
    <>
      <StatusBarPage />
      <SafeAreaView style={{ flex: 1, position: 'relative' }}>
        <LinearGradient
          colors={['#141215', '#320e0e', '#141215']}
          style={[styles.gradient, { paddingBottom: 10 }]}
        >
          <View style={styles.WPDHeader}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Ionicons name="arrow-undo-outline" style={styles.WPDMainIcon} />
            </TouchableOpacity>
            <Text style={styles.ReferralListHeading}>Referral List</Text>
          </View>
          <ScrollView>
            <View style={{ marginHorizontal: 10, marginTop: 15 }}>
              {referralList.map((item, index) => {
                const isExpanded = expandedId === item.title;
                return (
                  <View key={index} style={styles.MDBox}>
                    <TouchableOpacity
                      onPress={() => toggleAccordion(item.title)}
                      style={styles.Mdetailsheader}
                    >
                      <View style={styles.RLFirst}>
                        <Image source={item.image} style={styles.MDVector} />
                        <View style={styles.RLFirstLeft}>
                          <Text style={styles.MDheaderText}>{item.title}</Text>
                          <Text style={styles.MDheaderEmail}>{item.email}</Text>
                        </View>
                      </View>
                      <View style={styles.RLFirst}>
                        <Text style={styles.MDheaderEarning}>
                          Earning ₹{item.earning}
                        </Text>
                        <AntDesign
                          name={isExpanded ? 'downcircle' : 'leftcircle'}
                          style={styles.MDIcon}
                        />
                      </View>
                    </TouchableOpacity>
                    {isExpanded && (
                      <View style={styles.memberDetailsBox}>
                        <View style={styles.RLBtmBox}>
                          <Text style={styles.memberDetailsRightText}>
                            ₹{item.registered}
                          </Text>
                          <Text style={styles.MDheaderText}>Registered</Text>
                        </View>
                        <View style={styles.RLBtmBox}>
                          <Text style={styles.memberDetailsRightText}>
                            ₹{item.cashback}
                          </Text>
                          <Text style={styles.MDheaderText}>CashBack</Text>
                        </View>
                        <View style={styles.RLBtmBox}>
                          <Text style={styles.memberDetailsRightText}>
                            ₹{item.purchasing}
                          </Text>
                          <Text style={styles.MDheaderText}>Purchasing</Text>
                        </View>
                      </View>
                    )}
                  </View>
                );
              })}
            </View>
          </ScrollView>
        </LinearGradient>
      </SafeAreaView>
    </>
  );
}
