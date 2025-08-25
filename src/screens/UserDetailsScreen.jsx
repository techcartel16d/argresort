import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import DatePicker from 'react-native-date-picker';
import moment from 'moment';
import { screenHeight, screenWidth } from '../constants/Constant';
import { COLORS } from '../theme/theme';
import InputField from '../components/InputField';
import CustomButton from '../components/CustomButton';
import { useDispatch } from 'react-redux';
import { updateProfileSlice } from '../redux/AuthSlice';
import { Dropdown } from 'react-native-element-dropdown';
import { showSuccessToast } from '../utils/toastUtils';
import { resetAndNavigate } from '../constants/NavigationUtil';
import { setItem } from '../utils/mmkvStorage';

const UserDetailsScreen = () => {
    const dispatch = useDispatch()
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        date_of_birth: '',
        state: '',
        city: '',
        dob: '',
    });

    const [date, setDate] = useState(new Date());
    const [open, setOpen] = useState(false);

    const handleInputChange = (field, value) => {
        setFormData({ ...formData, [field]: value });
    };

    const handleDateConfirm = (selectedDate) => {
        setOpen(false);
        setDate(selectedDate);
        const formattedDate = moment(selectedDate).format('YYYY-MM-DD');
        setFormData({ ...formData, date_of_birth: formattedDate });
    };

    const handleSubmit = async () => {
        const dataToSubmit = new FormData();

        try {
            Object.entries(formData).forEach(([key, value]) => {
                dataToSubmit.append(key, value);
            });

            // 🐛 .entries() doesn't work in React Native FormData, use _parts
            // console.log('Submitting FormData:');
            dataToSubmit._parts.forEach(([key, value]) => {
                console.log(`${key}: ${value}`);
            });

            const res = await dispatch(updateProfileSlice(formData)).unwrap();

            if (res.status_code === 200) {
                console.log("Profile updated successfully");
                showSuccessToast(res.message)
                setItem('user', res.data)
                resetAndNavigate('TabRoutes')
            } else {
                console.log("Error in response", res);
                showSuccessToast(res.message)
            }
        } catch (error) {
            console.log("ERROR IN UPDATE PROFILE", error);
        }
    };


    const slots = [
        { label: 'Male', value: 'male' },
        { label: 'Female', value: 'female' },
        { label: 'Other', value: 'other' },
    ];

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.white }}>
            <View style={styles.container}>
                <Text style={styles.title}>User Information</Text>

                <InputField
                    label={'Enter Name'}
                    value={formData.name}
                    onChangeText={(text) => handleInputChange('name', text)}
                />
                <InputField
                    label={'Enter Email'}
                    value={formData.email}
                    onChangeText={(text) => handleInputChange('email', text)}
                />

                <TouchableOpacity onPress={() => setOpen(true)} activeOpacity={0.8}>
                    <View pointerEvents="none">
                        <InputField
                            label="Date of Birth"
                            value={formData.date_of_birth || ''}
                            editable={false}

                        />
                    </View>
                </TouchableOpacity>

                {/* <InputField
                    label={'Enter Gender'}
                    value={formData.gender}
                    onChangeText={(text) => handleInputChange('gender', text)}
                /> */}


                <Dropdown
                    style={styles.poolBookingDropdown}
                    placeholderStyle={styles.poolBookingDropdownText}
                    selectedTextStyle={styles.poolBookingDropdownText}
                    data={slots}
                    labelField="label"
                    valueField="value"
                    placeholder="Select Gender"
                    value={formData.gender}
                    onChange={item => handleInputChange('gender', item.value)}
                />



                <InputField
                    label={'Enter State'}
                    value={formData.state}
                    onChangeText={(text) => handleInputChange('state', text)}
                />
                <InputField
                    label={'Enter City'}
                    value={formData.city}
                    onChangeText={(text) => handleInputChange('city', text)}
                />



                {/* Date Picker Modal */}
                <DatePicker
                    modal
                    open={open}
                    date={date}
                    mode="date"
                    maximumDate={new Date()}
                    onConfirm={handleDateConfirm}
                    onCancel={() => setOpen(false)}
                />

                <CustomButton label="Update" onPress={handleSubmit} />
            </View>
        </SafeAreaView>
    );
};

export default UserDetailsScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: screenWidth * 4,
    },
    title: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: screenHeight,
        textAlign: 'center',
    },
    poolBookingDropdown: {
        height: 50,
        backgroundColor: '#f1f3fc',
        borderRadius: 5,
        paddingHorizontal: 10,
        marginBottom: 10,
    },
    poolBookingDropdownText: {
        fontFamily: 'WorkSans-Regular',
        fontSize: 14,
        color: COLORS.black,
    },
});
