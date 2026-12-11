import React, {useState, useEffect, useRef} from 'react';
// import { GoogleSignin, statusCodes, GoogleSigninButton } from '@react-native-google-signin/google-signin';
// import { GoogleSignin } from '@react-native-google-signin/google-signin';
import {
  Button,
  Modal,
  Image,
  ImageBackground,
  StyleSheet,
  input,
  Text,
  View,
  Pressable,
  TextInput,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  ToastAndroid,
  FlatList,
  Linking,
} from 'react-native';
import styles from '../utils/Styles';
import {heightPercent as hp, widthPrecent as wp} from '../utils/responsive';
import LinearGradient from 'react-native-linear-gradient';
import OTPTextView from 'react-native-otp-textinput';
import Api from '../../redux/Api';
import Loading from '../../custom';
import {
  onFacebookButtonPress,
  onGoogleButtonPress,
} from '../utils/SocialSignin';
import storage from '../utils/storageService';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import {useNavigation} from '@react-navigation/native';
// import OtpInputs from 'react-native-otp-inputs';
export default OTPVerification = ({route}) => {
  const navigation = useNavigation();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const {otp, number, userId} = route.params;
  console.log(phoneNumber);

  const handleSubmit = async () => {
    try {
      if (!phoneNumber) {
        ToastAndroid.show('Please Enter Valid Opt', ToastAndroid.SHORT);
        return;
      }
      if (phoneNumber.length < 4) {
        ToastAndroid.show('Please Enter Valid Opt', ToastAndroid.SHORT);
        return;
      }
      setLoading(true);
      const data = {
        loginId: userId,
        otp: phoneNumber,
      };
      const endpoint = 'addOtp';
      const res = await Api.postRequest(endpoint, JSON.stringify(data));
      if (res?.message === 'OTP log created successfully') {
        await storage.setItem(storage.use_id, userId);
        // navigation.navigate('currentLocation');
        navigation.reset({index: 0, routes: [{name: 'currentLocation'}]});
        ToastAndroid.show('Opt verification Success', ToastAndroid.SHORT);
      } else {
        ToastAndroid.show(res?.message, ToastAndroid.SHORT);
      }
    } catch (err) {
      console.log(err);
      setLoading(false);
      ToastAndroid.show('Invalid otp', ToastAndroid.SHORT);
    }
  };
  const resendOpt1 = async () => {
    setLoading(true);
    const endpoint = 'addPhoneNumber';
    const data = {
      phoneId: 1,
      phoneNumber: number,
      isActive: 1,
      createdBy: 1,
      updatedBy: 1,
    };

    const response = await Api.postRequest(endpoint, JSON.stringify(data));
    // console.log('tjis issi resp', response.);
    if (response?.message === 'API successful') {
      navigation.navigate('OTPVerification', {phone: phoneNumber});
      ToastAndroid.show('Opt sent', ToastAndroid.SHORT);
    } else {
      ToastAndroid.show('failed to send otp', ToastAndroid.SHORT);
    }
    setLoading(false);
  };
  const resendOpt = async () => {
    await AsyncStorage.clear();
    try {
      if (!number) {
        ToastAndroid.show(
          'Please Enter A Valid Mobile Number',
          ToastAndroid.SHORT,
        );
        return;
      }
      if (number.length < 10) {
        ToastAndroid.show(
          'Please Enter A Valid 10 digit Mobile Number',
          ToastAndroid.SHORT,
        );
        return;
      }
      setLoading(true);
      const endpoint = 'addPhoneNumber';
      const data = {
        phoneNumber: number,
      };

      const response = await Api.postRequest(endpoint, JSON.stringify(data));
      if (response?.message === 'API successful' || response.data) {
        await storage.setItem(storage.PHONE, number);
        sendSms(response?.data?.otp, number, response?.data?.id);
      }
    } catch (error) {
      setLoading(false);
      console.error(error);
      ToastAndroid.show('Something went wrong', ToastAndroid.SHORT);
    }
  };
  const sendSms = async (otp, number, id) => {
    try {
      let data = new FormData();
      data.append('userid', 'bworth');
      data.append('password', 'Tech@1234');
      data.append('mobile', number);
      data.append('senderid', 'BWOTP');
      data.append('dltEntityId', '1701172561388054207');
      data.append(
        'msg',
        `Hi User, Your OTP for login/registration is ${otp}. This is valid for 45 seconds. Please enter and proceed. Powered by BWORTH`,
      );
      data.append('sendMethod', 'quick');
      data.append('msgType', 'unicode');
      data.append('dltTemplateId', '1707172622351250555');
      data.append('output', 'json');
      data.append('duplicatecheck', 'true');
      const response = await axios.post(
        'https://alerts.cbis.in/SMSApi/send',
        data,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        },
      );
      if (
        response.data.statusCode == 200 ||
        response.data?.status == 'success'
      ) {
        navigation.replace('OTPVerification', {otp, number, userId: id});
        ToastAndroid.show('Otp Sent', ToastAndroid.SHORT);
        setLoading(false);
      }
    } catch (errr) {
      console.log(errr);
      ToastAndroid.show('Something went wrong', ToastAndroid.SHORT);
      setLoading(false);
    }
  };
  const navigateToLogin = () => {
    navigation.navigate('Login');
  };
  const input = useRef(null);
  return (
    <View style={{flex: 1, padding: 20, backgroundColor: '#f5f5f5'}}>
      {loading && <Loading />}
      <View style={{height: '20%'}} />
      <Text
        style={{
          fontSize: 20,
          fontWeight: '500',
          color: '#444',
          textAlign: 'center',
          marginBottom: 15,
        }}>
        Enter OTP Number
      </Text>

      <View style={{marginBottom: 20, width: '100%', alignItems: 'center'}}>
        {/* <FlatList
          horizontal

          data={[1, 2, 3, 4,]}
          renderItem={({ item, index }) =>
            <View
              style={{
                height: hp(5),
                width: hp(5),
                borderWidth: 1.5,
                marginLeft: wp(5),
                borderColor: '#4444',
                borderRadius: hp(2.5),
                alignItems: 'center',
                justifyContent: 'center'
              }}><Text style={{ color: '#444', fontSize: 18, fontWeight: '500' }}>{item}</Text></View>

          }
        /> */}
        <OTPTextView
          ref={input}
          containerStyle={{}}
          textInputStyle={{
            height: hp(6),
            width: hp(6),
            borderWidth: 1,
            marginLeft: wp(5),
            borderColor: '#444444',
            borderRadius: hp(3),
            alignItems: 'center',
            justifyContent: 'center',
          }}
          handleTextChange={ter => {
            setPhoneNumber(ter);
          }}
          handleCellTextChange={() => {
            'ok';
          }}
          offTintColor={'#444444'}
          tintColor={'#444444'}
          inputCount={4}
          keyboardType="numeric"
        />
      </View>

      <Text style={{textAlign: 'center', color: '#4444', marginBottom: 20}}>
        If you didn't receive a code,{' '}
        <Text
          onPress={resendOpt}
          style={{color: '#007bff', fontWeight: 'bold'}}>
          Resend
        </Text>
      </Text>

      <LinearGradient
        style={{height: hp(6), borderRadius: wp(6), marginTop: 20}}
        colors={['#2AAFE5', '#4370F0']} //2AAFE5
        start={{x: 0, y: 0.5}}
        end={{x: 1, y: 0.5}}>
        <TouchableOpacity
          onPress={handleSubmit}
          style={{
            height: '100%',
            width: '100%',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Text
            style={{
              color: '#fff',
              fontSize: 18,
              fontWeight: 'bold',
            }}>
            Submit
          </Text>
        </TouchableOpacity>
      </LinearGradient>

    </View>
  );
};
