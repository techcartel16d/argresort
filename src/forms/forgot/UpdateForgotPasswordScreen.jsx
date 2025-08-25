import {
    View,
    Text,
    Image,
    StatusBar,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    SafeAreaView,
    ActivityIndicator
} from 'react-native';
import React, { useState } from 'react';
import Ionicons from 'react-native-vector-icons/Ionicons';
import InputField from '../../components/InputField';
import CustomButton from '../../components/CustomButton';
import { COLORS } from '../../theme/theme';
import { screenHeight, screenWidth } from '../../constants/Constant';
import { goBack, navigate } from '../../constants/NavigationUtil';
import { RFValue } from 'react-native-responsive-fontsize';
import { useDispatch } from 'react-redux';
import { updateForgotPasswordSlice } from '../../redux/AuthSlice';
import { showSuccessToast, showErrorToast } from '../../utils/toastUtils';
import StatusBarPage from '../../screens/StatusBarPage';
import AuthHeader from '../../components/AuthHeader';

export default function UpdateForgotPasswordScreen({ route }) {
    const { mobile } = route.params;
    const dispatch = useDispatch();
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false); // NEW LOADING STATE

    const handleUpdatePassword = async () => {
        if (!password || !confirmPassword) {
            showErrorToast("Please enter both fields");
            return;
        }

        if (password !== confirmPassword) {
            showErrorToast("Password and Confirm Password do not match");
            return;
        }

        setLoading(true); // START LOADING
        const updatePasswordData = {
            mobile,
            pin: confirmPassword
        };

        try {
            const res = await dispatch(updateForgotPasswordSlice(updatePasswordData)).unwrap();
            if (res.status_code == 200) {
                console.log(res);
                showSuccessToast(res.message);
                navigate('LoginScreen');
            }
        } catch (error) {
            console.log("ERROR IN UPDATE PASSWORD", error);
        } finally {
            setLoading(false); // STOP LOADING
        }
    };

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <AuthHeader title={"Reset Password"} />
            <View style={styles.container}>
                {/* <StatusBarPage /> */}
                <Image
                    source={require('../../../assets/images/city.png')}
                    style={styles.mainhomebtmimage}
                />
                <ScrollView contentContainerStyle={styles.scrollView}>
                    {/* <View style={{
                        width: '100%',
                        flexDirection: 'row',
                        paddingHorizontal: screenWidth * 4,
                        gap: screenWidth * 2,
                        alignItems: 'center',
                        justifyContent: 'flex-start',
                        marginBottom: screenHeight
                    }}>
                        <TouchableOpacity onPress={() => goBack()}>
                            <Ionicons name="arrow-undo-sharp" style={styles.backBtn} />
                        </TouchableOpacity>

                        <Text>Reset Your Password</Text>
                    </View> */}

                    <View style={styles.formContainer}>
                        <InputField
                            label={'New Password'}
                            icon={
                                <Ionicons
                                    name="lock-closed-outline"
                                    size={23}
                                    color={COLORS.blue}
                                    style={styles.icon}
                                />
                            }
                            keyboardType="numeric"
                            onChangeText={(text) => setPassword(text)}
                        />
                        <InputField
                            label={'Confirm Password'}
                            isSecure={true}
                            icon={
                                <Ionicons
                                    name="lock-closed-outline"
                                    size={22}
                                    color={COLORS.blue}
                                    style={styles.icon}
                                />
                            }
                            keyboardType="numeric"
                            onChangeText={(text) => setConfirmPassword(text)}
                        />

                        <View style={styles.buttonContainer}>
                            {loading ? (
                                <ActivityIndicator size="large" color={COLORS.blue} />
                            ) : (
                                <CustomButton onPress={handleUpdatePassword} label={'reset password'} />
                            )}
                        </View>
                    </View>
                </ScrollView>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.white,
        position: 'relative',
    },
    mainhomebtmimage: {
        position: 'absolute',
        bottom: 0,
        width: 400,
        height: 121,
        alignSelf: 'center',
        opacity: 0.8,
    },
    backBtn: {
        fontSize: 20,
        alignSelf: 'flex-start',
    },
    scrollView: {
        flexGrow: 1,
    },
    formContainer: {
        padding: 5,
        marginVertical: 10,
        marginHorizontal: 15,
        borderRadius: 10,
        width: '90%',
        alignSelf: 'center',
    },
    icon: {
        marginRight: 5,
    },
    buttonContainer: {
        marginBottom: 20,
        marginTop: 10,
        alignItems: 'center'
    },
});
