import React, { useEffect, useRef } from 'react';
import { Animated, Image, SafeAreaView, StyleSheet } from 'react-native';
import { COLORS } from '../theme/theme';
import { screenHeight } from '../constants/Constant';
import { resetAndNavigate } from '../constants/NavigationUtil';
import verifyToken from '../utils/verifyToken';
import { clearAll } from '../utils/mmkvStorage';

const SplashScreen = () => {
    const slideAnim = useRef(new Animated.Value(screenHeight * 30)).current; // start from bottom
    // clearAll()
    useEffect(() => {
        Animated.timing(slideAnim, {
            toValue: 0, // move to original position
            duration: 800,
            useNativeDriver: true,
        }).start(() => {
            setTimeout(() => {
                if (verifyToken()) {
                    resetAndNavigate('TabRoutes')
                } else {

                    resetAndNavigate('AuthStack')
                }
            }, 1000)

        });
    }, []);




    return (
        <SafeAreaView style={styles.container}>
            <Animated.Image
                source={require('../../assets/favicon.png')}
                style={[
                    styles.image,
                    {
                        transform: [{ translateY: slideAnim }],
                    },
                ]}
            />
        </SafeAreaView>
    );
};

export default SplashScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.white,
        alignItems: 'center',
        justifyContent: 'center',
    },
    image: {
        width: screenHeight * 25,
        height: screenHeight * 25,
        resizeMode: 'contain',
    },
});
