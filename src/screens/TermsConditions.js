import { Text, View, ScrollView, ActivityIndicator } from 'react-native';
import React, { useEffect, useState } from 'react';
import StatusBarPage from './StatusBarPage';
import { styles } from '../components/Style';
import HeaderCommon from './HeaderCommon';
import { COLORS } from '../theme/theme';
import { useDispatch } from 'react-redux';
import { getTermsAndConditionSlice } from '../redux/HomeSlice';
import htmlToPlainText from '../utils/formateHTML';
import { SafeAreaView } from 'react-native-safe-area-context';

// Function to decode HTML entities
// Decode HTML entities
// const decodeHTMLEntities = (text) => {
//   if (!text) return '';
//   return text
//     .replace(/&lt;/g, '<')
//     .replace(/&gt;/g, '>')
//     .replace(/&amp;/g, '&')
//     .replace(/&quot;/g, '"')
//     .replace(/&#39;/g, "'")
//     .replace(/&nbsp;/g, ' ');
// };

// // Convert HTML to clean, structured plain text
// const htmlToPlainText = (html) => {
//   if (!html) return '';

//   // Step 1: Decode HTML entities
//   let decoded = decodeHTMLEntities(html);

//   // Step 2: Add formatting for specific tags
//   decoded = decoded.replace(/<br\s*\/?>/gi, '\n');
//   decoded = decoded.replace(/<\/div>/gi, '\n');
//   decoded = decoded.replace(/<li>/gi, '• ');
//   decoded = decoded.replace(/<\/ul>/gi, '\n');
//   decoded = decoded.replace(/<\/h[1-6]>/gi, '\n');
//   decoded = decoded.replace(/<h[1-6][^>]*>/gi, '\n\n'); // Headings start with extra space

//   // Step 3: Remove remaining HTML tags
//   decoded = decoded.replace(/<\/?[^>]+(>|$)/g, '');

//   // Step 4: Remove extra spaces/newlines
//   decoded = decoded.replace(/\n\s*\n\s*\n+/g, '\n\n'); // Max 2 newlines
//   decoded = decoded.replace(/[ \t]+/g, ' '); // Multiple spaces to single
//   decoded = decoded.replace(/^\s+|\s+$/g, ''); // Trim start/end spaces

//   return decoded.trim();
// };

export default function TermsConditions() {
  const dispatch = useDispatch();
  const [termsText, setTermsText] = useState('');
  const [loading, setLoading] = useState(false)

  const fetchTermsAndConditions = async () => {
    setLoading(true)
    try {
      const res = await dispatch(getTermsAndConditionSlice()).unwrap();
      if (res.status_code == 200) {
        const cleanText = htmlToPlainText(res.data.description);
        setTermsText(cleanText);
      } else {
        console.log('Else error in response', res);
      }
    } catch (error) {
      console.log('ERROR IN FETCH TERMS CONDITION', error);
    } finally {
      setLoading(false)
    }
  };

  useEffect(() => {
    fetchTermsAndConditions();
  }, []);



  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.white }}>
      <HeaderCommon headername="Terms & Conditions" />
      {
        loading ? (
          <ActivityIndicator size={'large'} color={'orange'} />
        ) : (
          <ScrollView contentContainerStyle={styles.termsContainer}>
            <View style={styles.termsCard}>
              <Text style={styles.termsTitle}>Terms & Conditions</Text>
              <Text style={styles.termsText}>{termsText}</Text>
            </View>
          </ScrollView>
        )
      }

    </SafeAreaView>
  );
}
