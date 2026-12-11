import React, {useState, useEffect} from 'react';
import {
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
} from 'react-native';
import styles from './utils/Styles';
import Button from '../components/Button';
import axios from 'axios';
import Api from '../redux/Api';
import {useNavigation} from '@react-navigation/native';
export default Sell = ({}) => {
  const navigation = useNavigation();
  const handleSubmit = async type => {
    const data = {
      sellerId: 1,
      sell: type === 'yes' ? 1 : 0,
      isActive: 1,
      createdBy: 1,
      updatedBy: 1,
    };
    const endpoint = 'addSellClothe';
    const response = await Api.postRequest(endpoint, JSON.stringify(data));
    if (response.message === 'Sell clothes added successfully') {
      if (type === 'yes') {
        navigation.navigate('wardrobe');
      } else {
        navigation.reset({index: 0, routes: [{name: 'Dashboard'}]});
      }
    } else {
      ToastAndroid.show('Sell clothes error', ToastAndroid.SHORT);
    }
  };

  const handleNoPress = () => {
    navigation.navigate('Dashboard');
  };

  return (
    <View style={styles.container3}>
      <View style={styles.container3}>
        <ImageBackground
          source={require('../assets/Sell.png')}
          style={styles.backgroundImage}>
          <View style={styles.overlay}></View>
        </ImageBackground>
      </View>
      <View
        style={{
          position: 'absolute',
          borderColor: 'black',
          borderWidth: 1,
          borderRadius: 15,
          bottom: 240,
          left: 30,
          right: 30,
          height: '30%',
          backgroundColor: 'white',
          shadowColor: '#000', // Shadow color
          shadowOffset: {width: 0, height: 10}, // Shadow offset
          shadowOpacity: 0.3, // Shadow opacity
          shadowRadius: 20, // Shadow radius
          elevation: 10,
        }}>
        <View
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}>
          <Text style={styles.t1}>Would you like to sell your old</Text>
          <Text style={styles.t2}>clothes ?</Text>
          {/* <View style={{display:'flex',fSellClothelexDirection:'row',alignItems:'center'}}>
    
             </View> */}
          <View
            style={[styles.buttonContainer, {marginTop: 30, width: '100%'}]}>
            <Button
              onPress={() => handleSubmit('yes')}
              background
              style={{width: '30%', height: '43%'}}
              title={'Yes'}
              textStyle={{
                // color: '#707070',
                fontWeight: '400',
                fontSize: 16,
              }}
            />
            <Button
              onPress={() => handleSubmit('no')}
              style={{
                width: '30%',
                height: '43%',
                borderWidth: 0.5,
                borderColor: '#707070',
              }}
              title={'No'}
              textStyle={{
                color: '#707070',
                fontWeight: '400',
                fontSize: 16,
              }}
            />
          </View>
        </View>
      </View>
    </View>
  );
};
