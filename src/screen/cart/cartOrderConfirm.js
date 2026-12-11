import React, { useEffect, useState } from 'react';
import { Image, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import Header from '../../components/Header';
import Button from '../../components/Button';
import storage from '../utils/storageService';
import Api from '../../redux/Api';
import { useFocusEffect } from '@react-navigation/native';

export default CartOrderConfirm = ({ navigation, route }) => {
  const { data } = route.params;
  const [orderData, setOrderData] = useState([]);

  const navigateToMyOrders = () => {
    navigation.navigate('MyOrders', { data: [], item: data });
  };

  useFocusEffect(
    React.useCallback(() => {
      orderConfirm();
      
    }, [])
  )

  const orderConfirm = async () => {
    try {
      const user_id = await storage.getItem(storage.use_id);
      const endPoint = `getOrderConfirmationById?loginId=${user_id}&orderId=${data?.orderId}`;
      const response = await Api.getRequest(endPoint);
      if (response.data) {
        setOrderData(response.data.productPaymentData || []); // Default to empty array
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <ScrollView>
        <Header color={true} width={'50%'} title={'Order Confirmation'} />
        <Image
          style={{ alignSelf: 'center', marginTop: '5%' }}
          source={require('../../assets/orderconfirmation.png')}
        />
        <View
          style={{
            height: 0.5,
            backgroundColor: 'gray',
            width: '100%',
            marginTop: 20,
          }}
        />
        <View style={{ flex: 1, padding: 20 }}>
          {orderData.length > 0 ? (
            orderData.map((item, index) => {
              return (
                <View key={index} style={{ flexDirection: 'row', alignItems: "center", gap: 15, marginBottom: 15 }}>
                  <Image
                    resizeMode="stretch"
                    source={{ uri: item?.Image1 }}
                    style={{ width: 100, height: 120, borderRadius: 6 }}
                  />
                  <View style={{ display: 'flex', flexDirection: 'column' }}>
                    <Text
                      style={{
                        color: '#000000',
                        marginBottom: 10,
                      }}>
                      {item?.productName || 'LAMERI'}
                    </Text>
                    {item?.productDescription && (
                      <Text
                        style={{
                          color: '#555555',
                          marginBottom: 10,
                          fontSize: 13,
                        }}>
                        {item?.productDescription}
                      </Text>
                    )}
                    {/* <Text
                      style={{
                        fontSize: 12,
                        color: '#000000',
                      }}>
                      Size: {data.Size}
                    </Text> */}
                    {/* <Text
                      style={{
                        fontSize: 14,
                        marginBottom: 0,
                        color: '#1DD8E0',
                        marginTop: 10,
                      }}>
                      ₹ {data.subtotal}
                    </Text> */}
                  </View>

                </View>
              )
            })
          ) : (
            <Text style={{ textAlign: 'center', marginTop: 20 }}>
              No order data found
            </Text>
          )}
        </View>
      </ScrollView>
      <View style={{ position: "fixed", bottom: 0, padding: 20 }}>
        <View
          style={{
            display: 'flex',
            flexDirection: 'row',
            marginVertical: 20,
            width: '100%',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          <Text
            style={{
              fontSize: 15,
              color: '#333333',
            }}>
            TOTAL ORDER AMOUNT
          </Text>

          <Text
            style={{
              fontSize: 15,
              color: '#1DD8E0',
            }}>
            ₹ {data.subtotal || 2400}
          </Text>
        </View>

        <Button
          background={true}
          onPress={navigateToMyOrders}
          style={{
            backgroundColor: '#1FD3E0',
            borderRadius: 5,
            padding: 10,
            width: "100%",
            height: 50,
          }}
          title={'Track Order'}
        />
      </View>
    </View>
  );
};
