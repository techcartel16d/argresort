// src/utils/toastUtils.js
import Toast from 'react-native-toast-message';

export const showSuccessToast = (message, subMessage = '') => {
  Toast.show({
    type: 'success',
    text1: message,
    text2: subMessage,
    position: 'top',
     visibilityTime:1500
  });
};

export const showErrorToast = (message, subMessage = '') => {
  Toast.show({
    type: 'error',
    text1: message,
    text2: subMessage,
    position: 'top',
    visibilityTime:1500
  });
};

export const showInfoToast = (message, subMessage = '') => {
  Toast.show({
    type: 'info',
    text1: message,
    text2: subMessage,
    position: 'top',
     visibilityTime:1500
  });
};

export const showWarningToast = (message, subMessage = '') => {
  Toast.show({
    type: 'warning',
    text1: message,
    text2: subMessage,
    position: 'top',
     visibilityTime:1500
  });
};
