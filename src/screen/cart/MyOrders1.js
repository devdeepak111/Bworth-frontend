import React, { useState } from 'react';
import {
  Image,
  Text,
  View,
  ScrollView,
  FlatList,
  ToastAndroid,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import Header from '../../components/Header';
import Button from '../../components/Button';
import Api from '../../redux/Api';
import storage from '../utils/storageService';
import Loading from '../../custom';

export default MyOrders1 = ({ navigation, route }) => {
  const { orderId } = route.params;
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);

  useFocusEffect(
    React.useCallback(() => {
      getPaymentdata();
    }, [orderId])
  );

  const Submit = async () => {
    console.log("Proceeding with payment...");
    // Implement payment logic here
  };

  const getPaymentdata = async () => {
    try {
      setLoading(true);
      let user_id = orderId;
      console.log("üse--",user_id);

const login_id = await storage.getItem(storage.use_id);
console.log("login--",login_id);
console.log("Processed user_id:", user_id);
      const endPoint = `https://bworth.co.in/api/bworth/getOrderDetail?loginId=${login_id}&orderId=${user_id}`;
      https://bb62-2401-4900-1c64-11d3-3869-fc77-2f96-f0d6.ngrok-free.app/bworth/getOrderDetail?loginId=66&orderId=cd2c633a
      console.log("asde---",)
      const response = await Api.getRequest(endPoint);
      

      console.log("Response:", response);
      if (response?.data) {
        setData(response.data);
      } else {
        setData(null);
        ToastAndroid.show('No Data Found', ToastAndroid.SHORT);
      }
    } catch (err) {
      console.log('Error fetching data', err);
      ToastAndroid.show('Something went wrong', ToastAndroid.SHORT);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      {loading && <Loading />}
      <Header title={"Order Summary"} color={true} width={"100%"} />
      <ScrollView contentContainerStyle={{ paddingHorizontal: 15, paddingBottom: 10 }}>
        {data && (
          <>
            <Text style={{ fontSize: 17, fontWeight: 'bold', color: '#000000' }}>
              {data.quantity} items in this order
            </Text>

            {/* <View style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 10 }}>
              <Image
                source={{ uri: data.orderImage }}
                style={{ width: 60, height: 90, backgroundColor: "#D9D9D950", borderRadius: 6 }}
              />
              <View style={{ marginLeft: 15 }}>
                <Text style={{ color: '#000000', fontWeight: '600' }}>
                  {data.orderDescription}
                </Text>
                <Text style={{ color: '#555555', fontSize: 12 }}>
                  Color: {data.color}, Size: {data.size}
                </Text>
                <Text style={{ color: '#000000', fontSize: 12 }}>
                  Quantity: {data.quantity}
                </Text>
                <Text style={{ color: '#000000', fontSize: 12 }}>
                  ₹ {data.price}
                </Text>
              </View>
            </View> */}

            <Text style={{ fontSize: 17, fontWeight: 'bold', color: '#000000', marginTop: '8%' }}>
              Bill details
            </Text>

            <View style={{ flexDirection: 'row', justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
              <Text style={{ fontSize: 13, color: '#000000' }}>MRP Total</Text>
              <Text style={{ color: '#000000' }}>₹ {data.price}</Text>
            </View>

            <View style={{ flexDirection: 'row', justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
              <Text style={{ fontSize: 13, color: '#000000' }}>BWorth Smart Coin</Text>
              <Text style={{ color: '#000000', fontWeight: '600' }}>₹ {data.coin}</Text>
            </View>

            <View style={{ flexDirection: 'row', justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
              <Text style={{ fontSize: 13, color: '#000000' }}>Handling charge</Text>
              <Text style={{ color: '#000000', fontWeight: '600' }}>₹ {data.handlingCharge || 0}</Text>
            </View>

            <View style={{ flexDirection: 'row', justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
              <Text style={{ fontSize: 13, color: '#000000' }}>Delivery charge</Text>
              <Text style={{ color: '#000000', fontWeight: '500' }}>₹ {data.deliveryCharge || 0}</Text>
            </View>

            <View style={{ flexDirection: 'row', justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
              <Text style={{ fontSize: 13, fontWeight: 'bold', color: '#000000' }}>Bill total</Text>
              <Text style={{ color: '#000000', fontWeight: 'bold' }}>₹ {data.billTotal}</Text>
            </View>

            <View style={{ height: 1, backgroundColor: 'grey', width: '100%', marginVertical: 20 }} />

            <Text style={{ fontSize: 17, fontWeight: 'bold', color: '#000000' }}>Order details</Text>

            <View style={{ display: 'flex', flexDirection: 'column', marginTop: 10 }}>
              <Text style={{ fontSize: 13, fontWeight: 'bold', color: '#000000' }}>Order Id</Text>
              <Text style={{ marginTop: 4, color: '#000000' }}>BWO{data.orderId.toUpperCase()}</Text>
            </View>

            <View style={{ display: 'flex', flexDirection: 'column', marginTop: 10 }}>
              <Text style={{ fontSize: 13, color: '#000000',fontWeight: 'bold' }}>Payment Mode</Text>
              <Text style={{ marginTop: 10, color: '#000000' }}>{data.paymentMode}</Text>
            </View>

            <View style={{ display: 'flex', flexDirection: 'column', marginTop: 10 }}>
              <Text style={{ fontSize: 13, color: '#000000' ,fontWeight: 'bold'}}>Delivery Address</Text>
              <Text style={{ marginTop: 10, color: '#000000' }}>{data.deliveryAddress}</Text>
            </View>

         

            <Button
              title={'Go to Home'}
             onPress={() => {
          navigation.reset({ index: 0, routes: [{ name: 'Dashboard' }] });
        }} background={true}
              style={{
                marginTop: '10%',
                width: '100%',
                alignSelf: 'center',
                borderRadius: 10,
              }}
            />
          </>
        )}
      </ScrollView>
    </View>
  );
};
