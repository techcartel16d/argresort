import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TextInput,
  Modal,
  ScrollView,
  Platform,
  Alert,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import InputField from '../../components/InputField';
import CustomButton from '../../components/CustomButton';
import HeaderCommon from '../HeaderCommon';
import StatusBarPage from '../StatusBarPage';
import { styles } from '../../components/Style';
import { COLORS } from '../../theme/theme';
import DateTimePicker from '@react-native-community/datetimepicker';
import Ionicons from 'react-native-vector-icons/Ionicons';
import CheckBox from '@react-native-community/checkbox';
import { Dropdown } from 'react-native-element-dropdown';
import { RFValue } from 'react-native-responsive-fontsize';
import { screenHeight, screenWidth } from '../../constants/Constant';
import { useDispatch } from 'react-redux';
import { bookOrderSlice, getPoolSchedualByDateSlice, getPoolSchedualSlice, paymentResponseSlice } from '../../redux/HomeSlice';
import dateFormatYYYYMMDD from '../../utils/formatToDate';
import RazorpayCheckout from 'react-native-razorpay';
import moment from 'moment';
import { navigate, replace } from '../../constants/NavigationUtil';
import { SafeAreaView } from 'react-native-safe-area-context';


export default function PoolBooking({ route }) {
  const { pool } = route.params
  // console.log(pool)
  const dispatch = useDispatch()
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [people, setPeople] = useState('');
  const [schedule, setSchedule] = useState([])
  const [date, setDate] = useState(new Date());
  const [showDate, setShowDate] = useState(false);
  const [showTime, setShowTime] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [selectedTime, setSelectedTime] = useState(new Date());

  const [agreeTerms, setAgreeTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  const [bottomSheetVisible, setBottomSheetVisible] = useState(false);
  const [adults, setAdults] = useState(0);
  const [children, setChildren] = useState(0);
  const [totalAmount, setTotalAmount] = useState(null)
  const [totalSeat, setTotalSeat] = useState(0)

  const onChangeDate = (event, selectedDate) => {
    setShowDate(false);
    if (selectedDate) setDate(selectedDate);
    const formattedData = dateFormatYYYYMMDD(selectedDate.toDateString());
    getSchedulByDate(formattedData)

  };

  const onChangeTime = (event, selectedTimeVal) => {
    console.log(selectedTimeVal, event)
    setShowTime(false);
    if (selectedTimeVal) setSelectedTime(selectedTimeVal);
  };


  const getSchedules = async () => {
    try {
      const res = await dispatch(getPoolSchedualSlice(pool?.id)).unwrap()
      // console.log("response for schedule", res)
      // setSchedule(res.schedules);
      // setPoolData(res.pool)

    } catch (error) {
      console.log("ERROR IN GET SCHEDULE", res)
    }
  }


  const formatSchedulesForDropdown = (schedules) => {
    return schedules.map(item => ({
      label: `${item.start_time} - ${item.end_time}${item.is_offer ? `` : ''}`,
      value: item.schedule_id,
      fullData: item  // optional: keep full data if needed after selection
    }));
  };





  const getSchedulByDate = async (date) => {
    const dateObj = {
      date,
      id: pool?.id
    }

    // console.log("dateObj", dateObj)
    try {
      const res = await dispatch(getPoolSchedualByDateSlice(dateObj)).unwrap()
      console.log("response for schedule", res)
      const formattedSlots = formatSchedulesForDropdown(res.schedules);
      // console.log("formattedSlots", formattedSlots)
      setSchedule(formattedSlots); // optional
      // ✅ Set first slot as default
      if (formattedSlots.length > 0) {
        setSelectedSlot(0); // this will trigger useEffect
      }

    } catch (error) {
      console.log("ERROR IN GET SCHEDULE", res)
    }
  }


  useEffect(() => {
    const today = moment().format('YYYY-MM-DD'); // e.g., 2025-08-07
    getSchedulByDate(today);
  }, []);



  useEffect(() => {
    getSchedules()
  }, [])


  useEffect(() => {
    if (selectedSlot !== undefined && schedule[selectedSlot]?.fullData) {

      const adultPrice =
        schedule[selectedSlot].fullData.offer_adult_price ??
        schedule[selectedSlot].fullData.adult_price ??
        0;
      const totalSeat =
        schedule[selectedSlot].fullData.available_seats ?? 0;

      const childPrice =
        schedule[selectedSlot].fullData.offer_child_price ??
        schedule[selectedSlot].fullData.child_price ??
        0;

      const amount = (adultPrice * adults) + (childPrice * children);
      setTotalSeat(totalSeat)
      // console.log("amount", amount);
      setTotalAmount(amount);
    }
  }, [selectedSlot, children, adults, schedule]);




  const handleSubmit = async () => {
    if (!agreeTerms) {
      Alert.alert(
        'Agreement Required',
        'Please agree to the Terms & Conditions before submitting.'
      );
      return;
    }

    if (!selectedSlot) {
      Alert.alert('Missing Slot', 'Please select a slot.');
      return;
    }

    // const fullData = schedule[selectedSlot]?.fullData;
    // const adultPrice = fullData?.offer_adult_price ?? fullData?.adult_price ?? 0;
    // const childPrice = fullData?.offer_child_price ?? fullData?.child_price ?? 0;

    // const amount = (adultPrice * adults) + (childPrice * children);

    let formatedDate = dateFormatYYYYMMDD(date.toDateString())

    const poolBookingData = {
      "pool_id": pool?.id,
      "schedule_id": selectedSlot,
      "name": name,
      "mobile": mobile,
      "date": formatedDate,
      "no_of_adult": adults,
      "no_of_child": children,
      "amount": totalAmount
    }


    console.log("poolBookingData", poolBookingData)

    // return

    try {

      const res = await dispatch(bookOrderSlice(poolBookingData)).unwrap()
      if (res.status == 200) {
        console.log("order booked successfully", res)
        // modalVisible(true)
        // setName('')
        // setMobile('')
        // setAdults(0)
        // setChildren(0)
        // setTotalAmount(0)

        openRazorpayCheckout(res.order)
      } else {
        console.log("error in response", res)
      }


    } catch (error) {
      console.log("ERROR IN BOOKED ORDER", error)
    }






    // setLoading(true);
    // setTimeout(() => {
    //   setLoading(false);
    //   setModalVisible(true);
    //   setTimeout(() => {
    //     setModalVisible(false);
    //   }, 3000);
    // }, 2000);




  };




  const handlePeopleSubmit = () => {
    setPeople(`${adults} Adults, ${children} Children`);
    setBottomSheetVisible(false);
  };



  // RAZOR PAY FUNCTION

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
      const res = await dispatch(paymentResponseSlice(paymentResponse)).unwrap();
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
      const res = await dispatch(paymentResponseSlice(paymentResponse)).unwrap();
      console.log('Backend response on success:', res);
    } catch (err) {
      console.error('Error posting payment success to backend:', err);
    }
  }



  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.white }}>
      <HeaderCommon headername="Swimming Pool Booking" />
      <ScrollView style={[styles.container, { marginTop: 10 }]}>
        <Text style={styles.ACServiceText}>Enter Your Name</Text>
        <InputField onChangeText={setName} />

        <Text style={styles.ACServiceText}>Enter Mobile</Text>
        <InputField
          // label="Mobile Number"
          keyboardType="phone-pad"
          onChangeText={setMobile}
          maxLength={10}
        />



        <Text style={styles.ACServiceText}>Select Date</Text>
        <TouchableOpacity
          onPress={() => {
            setShowDate(true)
          }}
          style={[styles.dateButton, { marginBottom: screenHeight * 2 }]}
        >
          <Text style={styles.dateText}>{date.toDateString()}</Text>
        </TouchableOpacity>
        {showDate && (
          <DateTimePicker
            value={date}
            mode="date"
            display="default"
            onChange={onChangeDate}
          />
        )}

        {/* <Text style={styles.ACServiceText}>Select Time</Text> */}
        {/* <TouchableOpacity
          onPress={() => setShowTime(true)}
          style={styles.dateButton}
        >
          <Text style={styles.dateText}>
            {selectedTime.toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
            })}
          </Text>
        </TouchableOpacity> */}
        {/* {showTime && (
          <DateTimePicker
            value={selectedTime}
            mode="time"
            is24Hour={false}
            display="default"
            onChange={onChangeTime}
          />
        )} */}

        <Text style={styles.ACServiceText}>Select number of people</Text>
        <TouchableOpacity style={{
          flexDirection: 'row',
          backgroundColor: '#f1f3fc',
          paddingVertical: 15,
          paddingHorizontal: 10,
          marginBottom: 10,
          borderRadius: 5,
          alignItems: 'center',
          borderWidth: 0.5,
          borderColor: "#d2d2d2"
        }} onPress={() => setBottomSheetVisible(true)}>
          {/* <InputField
            label="Number of People"
            value={people}==
            editable={true}
            disable={true}
          /> */}

          {
            people ? (
              <Text>{people}</Text>

            ) : (
              <Text></Text>
            )
          }
        </TouchableOpacity>



        <Text style={styles.ACServiceText}>Select Available Slot</Text>
        <Dropdown
          style={styles.poolBookingDropdown}
          placeholderStyle={styles.poolBookingDropdownText}
          selectedTextStyle={styles.poolBookingDropdownText}
          data={schedule}
          labelField="label"
          valueField="value"
          placeholder=""
          value={selectedSlot}
          disable={schedule.length > 0 ? false : true}
          onChange={item => setSelectedSlot(item.value)}
        />




        <View style={{
          flexDirection:'row',
          gap:screenWidth * 3
          
        }}>
          <View style={{
            height: screenHeight * 6,
            backgroundColor: '#f1f3fc',
            borderRadius: screenWidth * 2,
            paddingHorizontal: screenWidth * 4,
            marginBottom: screenHeight * 3,
            justifyContent: 'center',
            width: screenWidth * 45,
            borderWidth: 0.5,
            borderColor: "#d2d2d2"

          }}>
            {
              selectedSlot ? (
                <Text style={{
                  fontWeight: 'bold'
                }}>Total : ₹{totalAmount}</Text>

              ) : (
                <Text style={{
                  fontWeight: 'bold'
                }}>Total :</Text>
              )
            }

          </View>

          <View style={{
            height: screenHeight * 6,
            backgroundColor: '#f1f3fc',
            borderRadius: screenWidth * 2,
            paddingHorizontal: screenWidth * 4,
            marginBottom: screenHeight * 3,
            justifyContent: 'center',
            width: screenWidth * 45,
            borderWidth: 0.5,
            borderColor: "#d2d2d2"

          }}>
            {
              
                <Text style={{
                  fontWeight: 'bold'
                }}>Available seats : {totalSeat}</Text>

            }

          </View>
        </View>



        <View style={styles.poolBookingCheckBox}>
          <CheckBox
            value={agreeTerms}
            onValueChange={setAgreeTerms}
            tintColors={{ true: COLORS.whatsappcolor, false: COLORS.grey }}
          />
          <View style={{ flexDirection: 'row' }}>
            <Text style={styles.poolBookingCheckAgree}>I agree to the</Text>
            <TouchableOpacity>
              <Text style={styles.poolBookingCheckTerms}>
                {' '}
                Terms & Conditions
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={{ marginVertical: 5 }}>
          <CustomButton
            label="Book Pool Slot"
            onPress={handleSubmit}
            isLoading={loading}
          />
        </View>



        {/* ✅ Booking Confirmation Modal */}
        <Modal
          animationType="fade"
          transparent
          visible={modalVisible}
          onRequestClose={() => setModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContainer}>
              <Ionicons
                name="checkmark-circle-sharp"
                size={60}
                color="#4BB543"
              />
              <Text style={styles.modalTitle}>Booking Successful</Text>
              <Text style={styles.modalMessage}>
                Your pool slot is booked. Our team will contact you shortly.
              </Text>
              <CustomButton
                label="Back To Home"
                onPress={() => setModalVisible(false)}
              />
            </View>
          </View>
        </Modal>

        {/* ✅ People Count Bottom Sheet */}
        {bottomSheetVisible && (
          <Modal animationType="slide" transparent visible={bottomSheetVisible}>
            <View style={styles.bottomSheetOverlay}>
              <TouchableOpacity onPress={() => setBottomSheetVisible(false)} style={{
                alignSelf: 'center',
                marginBottom: screenHeight * 1,
                width: screenWidth * 8,
                height: screenWidth * 8,
                borderRadius: screenWidth * 4,
                backgroundColor: 'red',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Ionicons name="close" size={RFValue(18)} color="#fff" />
              </TouchableOpacity>
              <View style={styles.bottomSheetContainer}>
                <Text style={styles.sheetTitle}>Add People</Text>

                <View style={styles.counterRow}>
                  <Text style={styles.counterLabel}>Adults</Text>
                  <View style={styles.counterControls}>
                    <TouchableOpacity
                      onPress={() => setAdults(Math.max(0, adults - 1))}
                    >
                      <Text style={styles.counterButton}>-</Text>
                    </TouchableOpacity>
                    <Text style={styles.counterValue}>{adults}</Text>
                    <TouchableOpacity onPress={() => setAdults(adults + 1)}>
                      <Text style={styles.counterButton}>+</Text>
                    </TouchableOpacity>
                  </View>
                </View>

                <View style={styles.counterRow}>
                  <Text style={styles.counterLabel}>Children</Text>
                  <View style={styles.counterControls}>
                    <TouchableOpacity
                      onPress={() => setChildren(Math.max(0, children - 1))}
                    >
                      <Text style={styles.counterButton}>-</Text>
                    </TouchableOpacity>
                    <Text style={styles.counterValue}>{children}</Text>
                    <TouchableOpacity onPress={() => setChildren(children + 1)}>
                      <Text style={styles.counterButton}>+</Text>
                    </TouchableOpacity>
                  </View>
                </View>

                <CustomButton label="Submit" onPress={handlePeopleSubmit} />
              </View>
            </View>
          </Modal>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
