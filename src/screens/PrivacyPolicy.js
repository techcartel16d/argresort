import { Text, View, ScrollView, ActivityIndicator } from 'react-native';
import React, { useEffect, useState } from 'react';
import StatusBarPage from './StatusBarPage';
import { styles } from '../components/Style';
import HeaderCommon from './HeaderCommon';
import { COLORS } from '../theme/theme';
import { useDispatch } from 'react-redux';
import { getPrivacyPolicySlice } from '../redux/HomeSlice';
import htmlToPlainText from '../utils/formateHTML';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function PrivacyPolicy() {
  const dispatch = useDispatch();
  const [privacyText, setPrivacyText] = useState('');
  const [loading, setLoading] = useState(false)

  const fetchPravacyPolicy = async () => {
    setLoading(true)
    try {
      const res = await dispatch(getPrivacyPolicySlice()).unwrap();
      if (res.status_code == 200) {
        const cleanText = htmlToPlainText(res.data.description);
        setPrivacyText(cleanText);
      } else {
        console.log('Else part privacy policy get', res);
      }
    } catch (error) {
      console.log('ERROR IN PRIVACY POLICY', error);
    } finally {
      setLoading(false)
    }
  };

  useEffect(() => {
    fetchPravacyPolicy();
  }, []);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.white }}>

      <HeaderCommon headername="Privacy Policy" />

      {
        loading ? (
          <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>

            <ActivityIndicator size={'large'} color={'orange'} />
          </View>
        ) : (
          <ScrollView contentContainerStyle={styles.privacyContainer}>


            <View style={styles.privacyCard}>
              <Text style={styles.privacyTitle}>Privacy Policy</Text>
              <Text style={styles.privacyText}>{privacyText}</Text>
            </View>
          </ScrollView>
        )
      }



    </SafeAreaView>
  );
}
