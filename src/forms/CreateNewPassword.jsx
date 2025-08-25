import React, { useState } from 'react';
import {
    SafeAreaView,
    StyleSheet,
    Text,
    View,
    TextInput,
    TouchableOpacity,
    Pressable,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { screenHeight, screenWidth } from '../constants/Constant';
import CustomButton from '../components/CustomButton';
import InputField from '../components/InputField';
import { COLORS } from '../theme/theme';
import { goBack, navigate } from '../constants/NavigationUtil';
import { useDispatch } from 'react-redux';
import { RegisterSetPinSlice } from '../redux/AuthSlice';
import { showErrorToast, showSuccessToast } from '../utils/toastUtils';
import { setItem } from '../utils/mmkvStorage';
import StatusBarPage from '../screens/StatusBarPage';

import { fetchFCMToken } from '../utils/requestPermissions';
import AuthHeader from '../components/AuthHeader';

const CreateNewPassword = ({ route }) => {
    const { mobile } = route.params || ''
    const dispatch = useDispatch()
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [loading, setLoading] = useState(false)

    const isPasswordValid = password.length >= 4;
    const isPasswordMatch = password === confirmPassword;

    const handleResetPassword = async () => {
        const token = await fetchFCMToken()
        try {

            if (!isPasswordMatch) return showErrorToast("Passwords do not match");
            if (!isPasswordValid) return showErrorToast("Password must be at least 4 characters");


            if (isPasswordValid && isPasswordMatch) {

                const pinData = {
                    mobile,
                    pin: confirmPassword,
                    fcm_token: token
                }
                const res = await dispatch(RegisterSetPinSlice(pinData)).unwrap()
                setLoading(true)
                if (res.status_code == 200) {
                    console.log("respose confirmpassword", res);
                    setItem('token', res.token)
                    showSuccessToast(res.message)
                    navigate('UserDetailsScreen')
                } else {
                    showErrorToast(res.message)
                    console.log("error in respose", res)
                }
            } else {
                showErrorToast(res.message)
            }
        } catch (error) {
            console.log("ERROR IN SET PASSWORD SCREEN ", error)
        } finally {
            setLoading(false)
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* <StatusBarPage />
            <TouchableOpacity onPress={() => goBack()}>
                <Icon name="arrow-undo-sharp" style={styles.backBtn} />
            </TouchableOpacity> */}
            <AuthHeader title={'Create Password'} />
            <View style={{
                gap: screenHeight * 2,
                padding: screenWidth * 2
            }}>
                <View>

                    <Text style={styles.title}>Create new password</Text>
                    <Text style={styles.subtitle}>
                        Your new password must be 8 digit.
                    </Text>
                </View>

                <View style={{}}>
                    <Text style={styles.inputLabel}>Password</Text>
                    <View style={{}}>
                        {/* <TextInput
                            style={styles.input}
                            secureTextEntry={!showPassword}
                            value={password}
                            onChangeText={setPassword}
                            placeholder="Enter new password"
                        /> */}
                        <InputField
                            label={'Enter password'}
                            keyboardType="numeric"
                            maxLength={10}
                            secureTextEntry={!showPassword}
                            onChangeText={setPassword}
                            value={password}
                        />
                        <TouchableOpacity style={{
                            position: 'absolute',
                            right: screenWidth * 2,
                            top: screenHeight * 1.5
                        }} onPress={() => setShowPassword(!showPassword)}>
                            <Icon name={showPassword ? 'eye-off' : 'eye'} size={20} color="#666" />
                        </TouchableOpacity>
                    </View>
                    <Text style={styles.helperText}>Must be at least 8 characters.</Text>
                </View>

                <View style={{}}>
                    <Text style={styles.inputLabel}>Confirm Password</Text>
                    <View style={{}}>
                        <InputField
                            label={'Enter confirm password'}
                            keyboardType="numeric"
                            maxLength={10}
                            secureTextEntry={!showConfirmPassword}
                            onChangeText={setConfirmPassword}
                            value={confirmPassword}
                        />
                        <TouchableOpacity style={{
                            position: 'absolute',
                            right: screenWidth * 2,
                            top: screenHeight * 1.5
                        }} onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                            <Icon name={showConfirmPassword ? 'eye-off' : 'eye'} size={20} color="#666" />
                        </TouchableOpacity>
                    </View>
                    <Text style={styles.helperText}>Both passwords must match.</Text>
                </View>
                {/* <TouchableOpacity
                    style={[
                        styles.button,
                        !(isPasswordValid && isPasswordMatch) && styles.buttonDisabled,
                    ]}
                    onPress={handleResetPassword}
                    disabled={!(isPasswordValid && isPasswordMatch)}
                >
                    <Text style={styles.buttonText}>Reset Password</Text>
                </TouchableOpacity> */}

                <CustomButton isLoading={loading} label={'Submit'} onPress={handleResetPassword} />
            </View>


        </SafeAreaView>
    );
};

export default CreateNewPassword;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        // paddingHorizontal: screenWidth * 2,
        backgroundColor: COLORS.white
    },
    backBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 30,
        // paddingHorizontal: screenWidth * 1
    },
    backText: {
        marginLeft: 6,
        fontSize: 16,
        color: '#000',
    },
    title: {
        fontSize: 22,
        fontWeight: '700',
        color: '#000',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 14,
        color: '#555',
        marginBottom: 30,
    },
    inputWrapper: {
        // marginBottom: 20,
    },
    inputLabel: {
        fontSize: 14,
        marginBottom: 6,
        fontWeight: '600',
        color: '#000',
    },
    inputRow: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 8,
        borderColor: '#ddd',
        borderWidth: 1,
        paddingHorizontal: 12,
    },
    input: {
        flex: 1,
        paddingVertical: 12,
        fontSize: 16,
        color: '#000',
    },
    helperText: {
        marginTop: 5,
        fontSize: 12,
        color: '#777',
    },
    button: {
        marginTop: 30,
        backgroundColor: '#7B4BFF',
        paddingVertical: 14,
        borderRadius: 8,
        alignItems: 'center',
    },
    buttonDisabled: {
        backgroundColor: '#ccc',
    },
    buttonText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 16,
    },
    backBtn: {
    fontSize: 20,
    alignSelf: 'flex-start',
    marginLeft: 20,
    marginVertical: 10,
  },
});
