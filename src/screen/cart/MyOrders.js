import React, { useState } from 'react';
import {
  Image,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  ToastAndroid,
  Pressable,
  Linking,
} from 'react-native';
import Header from '../../components/Header';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import Button from '../../components/Button';
import { WebView } from 'react-native-webview';
import storage from '../utils/storageService';
import Api from '../../redux/Api';
import Loading from '../../custom';
export default MyOrders = ({ route }) => {
  const { data, item } = route?.params;
  const navigation = useNavigation();
  const [myOrder, setMyOrder] = useState([]);
  const [loading, setLoading] = useState(false);
  const [orderTrack, setOrderTrack] = useState()

  useFocusEffect(
    React.useCallback(() => {
      getMyOrder()
    }, [])
  )
  const getMyOrder = async () => {
    try {
      const user_id = await storage.getItem(storage.use_id);
      const endPoint = `getMyOrderById?loginId=${user_id}`;
      const response = await Api.getRequest(endPoint);
      if (response.data) {
        setMyOrder(response?.data);
      } else {
        setData([])
        ToastAndroid.show('No Data Found', ToastAndroid.SHORT);
      }
      setLoading(false);
    } catch (err) {
      console.log(err);
      setLoading(false);
    }
  }
  return (
    <View style={{ flex: 1 }}>
      <Header width={"100%"} title={data?.length == 0 ? "Track Order" : 'My Orders'} />

      {!orderTrack ? <>
        {loading && <Loading />}
        {data?.length == 0 ?
          <WebView source={{ uri: `https://smartship.in/tracking/${item?.awb_number}` }} style={{ flex: 1 }} />
          :
          <ScrollView style={{ marginBottom: 20, backgroundColor: '#F5F5F5' }}>
            {myOrder?.length == 0 ? null :
              myOrder.map((item, index) => {
                return (
                  <View>
                 <TouchableOpacity
                 
                   onPress={() => navigation.navigate('MyOrders1', { orderId: item.orderId })} >
                  <View
                    key={index}
                    style={{
                      borderColor: '#E0E0E0',
                      borderWidth: 1,
                      borderRadius: 15,
                      width: '90%',
                      alignSelf: 'center',
                      marginVertical: 10,
                      backgroundColor: 'white',
                      shadowColor: '#000',
                      shadowOffset: { width: 0, height: 2 },
                      shadowOpacity: 0.3,
                      shadowRadius: 4,
                      elevation: 1,
                      padding: 15
                    }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <Text style={{ fontSize: 20, marginRight: 10 }}>✅</Text>
                      <View style={{ flexDirection: 'column' }}>
                        <Text
                          style={{
                            fontSize: 16,
                            fontWeight: 'bold',
                            color: '#000000',
                          }}>
                          BWO{item?.orderId.toUpperCase()}
                        </Text>
                        <Text
                          style={{ fontSize: 10, color: '#757575', marginLeft: '1%' }}>
                          {item?.awb_number}
                        </Text>
                      </View>
                    </View>
                    {/* <View style={{ flexDirection: 'row', marginVertical: 10 }}>
                      {item?.productPaymentData?.[0]?.images?.slice(0, 3).map((order, imgIndex) => {
                        return (
                          <TouchableOpacity
                            key={imgIndex}
                            onPress={() => navigation.navigate('MyOrders1', { orderId: item.orderId })}
                            style={{
                              borderWidth: 1,
                              borderColor: 'lightgrey',
                              marginLeft: 10,
                              borderRadius: 10,
                              width: 50,
                              height: 70,
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}>
                            <Image
                              source={{ uri: order }}
                              style={{
                                width: '85%',
                                height: '95%',
                                marginHorizontal: 0,
                                borderRadius: 10,
                              }}
                            />
                          </TouchableOpacity>
                        )
                      })}
                    </View> */}
                    <View
                      style={{
                        height: 1,
                        backgroundColor: '#E0E0E0',
                        marginVertical: 10,
                      }}
                    />
                    <View
                      style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                      <Pressable onPress={() => setOrderTrack(item?.awb_number)}>
                        <Text style={{ color: '#00A900', fontWeight: 'bold' }}>
                          Order Tracking
                        </Text>
                      </Pressable>

                      <Pressable 
                       onPress={() => {
    console.log("Invoice item:", item); // Log the item here
    Linking.openURL(item?.invociePdfUrl);
  }}
                      // onPress={() => Linking.openURL(item?.invociePdfUrl)}
                      >
                        <Text style={{ color: '#00A900', fontWeight: 'bold' }}>
                          Invoice View
                        </Text>
                      </Pressable>
                     
                     <TouchableOpacity
 onPress={() => {
            navigation.navigate('CancellationScreen');
          }}
         
          // style={{
          //   flexDirection: 'row',
          //   justifyContent: 'space-between',
          //   alignItems: 'center',
          //   paddingHorizontal: 20,
          //   backgroundColor: '#fff',
            
          //   marginLeft: 15,
          //   marginRight: 20,
            
          //   // height: hp(6),
           
          //   marginTop: 20,
          // }}
          >
              <Text style={{ color: '#00A900', fontWeight: 'bold' }}>
                        Cancel/Return
                      </Text>
          </TouchableOpacity>
                    
                    </View>
                  </View>
                  </TouchableOpacity>

                  <View style={{height:40}}></View>
                  </View>
                )
              })
            }
          </ScrollView>
        }
      </>
        :
        <WebView source={{ uri: `https://smartship.in/tracking/${orderTrack}` }} style={{ flex: 1 }} />
      }
      <Button
        background={true}
        onPress={() => {
          navigation.reset({ index: 0, routes: [{ name: 'Dashboard' }] });
        }}
        style={{
          backgroundColor: '#1FD3E0',
          borderRadius: 5,
          padding: 10,
          width: "90%",
          marginLeft: 20,
          height: 50,
          borderColor: '#BABABA',
          position: 'absolute',
          bottom: 10,
        }}
        title={'Go To Home'}
      />
    </View>
  );
};
