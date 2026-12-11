import React, { useState, useEffect } from 'react';
import {
  Image,
  Text,
  View,
  ScrollView,
  ToastAndroid,
  FlatList,
} from 'react-native';
import Header from '../../components/Header';
import { heightPercent, widthPrecent } from '../utils/responsive';
import Button from '../../components/Button';
import storage from '../utils/storageService';
import Api from '../../redux/Api';
import Loading from '../../custom';
import PhonePePaymentSDK from 'react-native-phonepe-pg';
import base64 from 'react-native-base64';
import * as sha256 from 'react-native-sha256';
import { useFocusEffect } from '@react-navigation/native';
import moment from 'moment';
export default PayMenethod = ({ navigation, route }) => {
  const { location } = route?.params
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const evironment = 'SANDBOX';
  const merchsnttId = 'PGTESTPAYUAT77';
  let logging = false;

  const Submit = async () => {
    console.log("ress--------${data?.commonData?}",data?.commonData);
    const phone = await storage.getItem(storage.PHONE);
    await PhonePePaymentSDK.init(evironment, merchsnttId, null, logging);
    const requuestBody = {
      merchantId: merchsnttId,
      merchantTransactionId: 'MT7850590068188104',
      merchantUserId: '',
      amount: data?.commonData?.toPay*100,
      callbackUrl: '',
      mobileNumber: phone,
      paymentInstrument: {
        type: 'PAY_PAGE',
      },
    };
    const payload = JSON.stringify(requuestBody);
    const apiEndPoint = '/pg/v1/pay';
    const salt_key = '14fa5465-f8a7-443f-8477-f986b8fcfde9',
      salt_index = 1;
    const data1 = base64.encode(payload);
    const main = data1 + apiEndPoint + salt_key;
    const checksum =
      (await sha256.sha256(data1 + apiEndPoint + salt_key)) +
      '###' +
      salt_index;
    PhonePePaymentSDK.startTransaction(data1, checksum, null, null)
      .then(res => {
        if (res.status == 'SUCCESS') {
          shippment_delivery();
        }
      })
      .catch(eer => {
        console.log(eer);
      });
  };

  const shippment_delivery = async () => {
    setLoading(true)
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    const raw = JSON.stringify({
      "username": "info@bworth.co.in",
      "password": "dd67779cf5c43365385c7adcb0029ef1",
      "client_id": "VFQOQZQQR4YGXYYCBB1FI1X67ZXXAMY332G1I02",
      "client_secret": "FLJJQ7(9Q@+*K#A_O11SRS5QD1MDS$^519+$7",
      "grant_type": "password"
    });

    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: raw,
      redirect: "follow"
    };
    fetch("https://oauth.smartship.in/loginToken.php", requestOptions)
      .then((response) => response.json())
      .then((result) => {
        if (result?.access_token) {
          order_confirmed(result?.access_token)
        } else {
          setLoading(false)
        }
      })
      .catch((error) => console.log(error))
  }

  const order_confirmed = async (token) => {
    console.log("orderConfirm--");
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    myHeaders.append("Authorization", `Bearer ${token}`);
    const productData = data?.productPaymentData?.map(item => ({
      client_product_reference_id: String(item?.productId),
      product_name: String(item?.productName),
      product_category: String(item?.Type),
      product_hsn_code: String(item?.SKUCode),
      product_quantity: String(item?.productQuantity),
      product_invoice_value: String(item?.SellingPrice),
      product_gst_tax_rate: "1",
      product_taxable_value: String(item?.SellingPrice),
      product_sgst_amount: "1",
      product_sgst_tax_rate: "1",
      product_cgst_amount: "1",
      product_cgst_tax_rate: "1",
      
    }));

    const raw = JSON.stringify({
      "request_info": {
        "client_id": "VFQOQZQQR4YGXYYCBB1FI1X67ZXXAMY332G1I02",
        "run_type": "create"
      },
      "orders": [
        {
          "client_order_reference_id": data?.commonData?.orderId,
          "shipment_type": 1,
          "order_collectable_amount": "0",
          "total_order_value":"0",
          //  String(data?.productPaymentData?.length),
          "payment_type": "prepaid",
          "package_order_weight": String(data?.package_order?.package_order_weight),
          "package_order_length": "12",
          "package_order_height": "5",
          "package_order_width": "8",
          "shipper_hub_id": "139365",
          "shipper_gst_no": "29ABCDE1234F2Z5",
          "order_invoice_date": moment(new Date()).format("DD-MM-YYYY"),
          "order_invoice_number": "TEST_COD_935",
          "is_return_qc": "0",
          "return_reason_id": "0",
          "order_meta": {
            "preferred_carriers": [
              1,
              3,
              279
            ]
          },
          "product_details": productData,
          "consignee_details": {
            "consignee_name": String(location?.fullName),
            "consignee_phone": String(location?.phoneNumber),
            "consignee_email": "",
            "consignee_complete_address": `${location?.houseNumberBuildingName}, ${location?.roadNameArea}, ${location?.City}, ${location?.state}`,
            // "consignee_pincode": String(location?.pinCode)
            "consignee_pincode": String(location?.pinCode)
          }
        }
      ]
    })

    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: raw,
      redirect: "follow"
    };
    fetch("https://api.smartship.in/v2/app/Fulfillmentservice/orderRegistrationOneStep", requestOptions)
      .then((response) => response.json())
      .then((result) => {
        // console.log("label_url", result?.data?.success_order_details?.shipping_info)
        // console.log("awb_number", result?.data?.success_order_details?.orders?.[0]?.awb_number)
        // console.log("errorr", result?.data?.errors)
         console.log("resultorderConfirm--",JSON.stringify(result));
        if (result?.data?.success_order_details?.shipping_info) {
          confiPayment(result?.data?.success_order_details?.shipping_info?.label_url, result?.data?.success_order_details?.orders?.[0]?.awb_number);
        } else {
          ToastAndroid.show(JSON.stringify(result?.data?.errors), ToastAndroid.SHORT);
          setLoading(false)
        }
      })
      .catch((error) => console.log("order_error", error))
  }

  useFocusEffect(
    React.useCallback(() => {
      getPaymentdata();
    }, [])
  )

  const getPaymentdata = async () => {
    try {
      setLoading(true);
      const user_id = await storage.getItem(storage.use_id);
      const endPoint = `getProductPaymentById?loginId=${user_id}`;
      const response = await Api.getRequest(endPoint);
      
       console.log("response-----",JSON.stringify(response));
      if (response?.data) {
        setData(response.data);
      }
      setLoading(false);
    } catch (err) {
      console.log('this is error', err);
      ToastAndroid.show('Something went wrong', ToastAndroid.SHORT);
      setLoading(false);
    }
  };

  const confiPayment = async (label_url, awb_number) => {
    try {
      const endPoint = 'addOrderConfirmation';
      setLoading(true);
      const user_id = await storage.getItem(storage.use_id);
  // First API Call: addOrderDetail
    const addOrderDetailData = {
      loginId: user_id,
      itemTotal: data?.commonData?.itemTotal ?? 0,
      orderImage: data?.productPaymentData?.[0]?.productImage ?? '',
      orderDescription: data?.productPaymentData?.[0]?.productDescription ?? '',
      color: data?.productPaymentData?.[0]?.Colour ?? 'N/A',
      size: data?.productPaymentData?.[0]?.Size ?? 'N/A',
      quantity: data?.productPaymentData?.[0]?.productQuantity ?? 0,
      price: data?.productPaymentData?.[0]?.SellingPrice ?? 0,
      MrpTotal: data?.commonData?.MrpTotal ?? 0,
      // itemTotal: 2,
      // orderImage: "http...",
      // orderDescription: "abcd",
      // color: "black",
      // size: "M",
      // quantity: 36,
      // price: 36,
      // MrpTotal: 36,
      coin: data?.commonData?.superCoins,
      billTotal:  data?.commonData?.toPay,
      orderId: data?.commonData?.orderId,
      paymentMode: "paid online",
      // deliveryAddress: "abc"
        deliveryAddress: data?.commonData?.deliverAddress ?? '',
    };
    const responses = await fetch('https://bworth.co.in/api/bworth/addOrderDetail', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(addOrderDetailData),
    });

    // Check if the request was successful
    if (!responses.ok) {
      throw new Error(`HTTP error! status: ${responses.status}`);
    }

    // Process the response if needed
    const result = await responses.json();
    console.log("Order details added successfully:", result);
 

      const postdata = {
        loginId: user_id,
        confirmation: true,
        subtotal: data?.commonData?.toPay,
        orderId: data?.commonData?.orderId,
        superCoins: data?.commonData?.superCoins,
        transitionId: "0RD04823698",
        awb_number: awb_number,
        sc_confirmation_no: "0RD04823698",
        invociePdfUrl: label_url
      };
      const response = await Api.postRequest(
        endPoint,
        JSON.stringify(postdata),
      );
      if (response?.message == 'API success') {
        ToastAndroid.show('Order confirmed', ToastAndroid.SHORT);
        navigation.navigate('cartOrderConfirm', { data: response?.data });
      }
      setLoading(false);
    } catch (err) {
      console.log(err);
      setLoading(false);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      {loading && <Loading />}
      <Header title={"Payment Method"} color={true} width={"100%"} />
      <View style={{ flex: 1, padding: 20 }}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 10 }}>
          <View
            style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 12 }}>
          </View>
          <Text
            style={{
              fontSize: 17,
              fontWeight: 'bold',
              color: '#000000',
            }}>
            {data?.productPaymentData?.length} items in this order
          </Text>

          <FlatList
            data={data?.productPaymentData ?? []}
            keyExtractor={(_, index) => index.toString()}
            renderItem={({ item }) => {
              return (
                <View
                  style={{
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginVertical: 10,
                    gap: 15
                  }}>
                  <Image
                    source={{ uri: item.productImage }}
                    style={{ width: 60, height: 90, backgroundColor: "#D9D9D950", borderRadius: 6 }}
                  />
                  <View>
                    <Text
                      style={{
                        color: '#000000',
                        fontWeight: '600',
                      }}>
                      {item?.productName}
                    </Text>
                    {item?.productDescription && (
                      <Text
                        style={{
                          color: '#555555',
                          fontSize: 12,
                        }}>
                        {item?.productDescription?.substring(0, 30)}...
                      </Text>
                    )}
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 15, marginVertical: 6 }}>
                      <View style={{ flexDirection: "row", alignItems: "center", gap: 5 }}>
                        <Text style={{ fontSize: 12, color: '#000000' }}>
                          Colour:
                        </Text>
                        <View style={{ fontSize: 12, color: '#000000', width: 15, height: 15, backgroundColor: item.Colour?.trim(), borderRadius: 15 / 2 }} />
                      </View>
                      <Text style={{ fontSize: 12, color: '#000000' }}>
                        Size: {item.Size}
                      </Text>
                      <Text style={{ fontSize: 12, color: '#000' }}>
                        Quantity: {item.productQuantity}
                      </Text>
                    </View>
                    <Text
                      style={{
                        color: '#000000',
                      }}>
                      ₹ {item?.SellingPrice}
                    </Text>
                  </View>
                </View>
              );
            }}
          />

          <Text
            style={{
              fontSize: 17,
              fontWeight: 'bold',
              color: '#000000',
              marginTop: '8%',
            }}>
            Bill details
          </Text>
          {/* <View style={{ flexDirection: 'row', justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
            <Text
              style={{
                fontSize: 13,
                color: '#000000',
              }}>
              MRP
            </Text>
            <Text
              style={{
                color: '#000000',
                fontWeight: '600',
              }}>
              ₹ {data?.commonData?.toPay}
            </Text>
          </View> */}
         <View style={{ flexDirection: 'row', justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
            <Text
              style={{
                fontSize: 13,
                color: '#000000',
              }}>
              Item total
            </Text>
            <Text style={{ color: '#000000' }}>
              ₹ {data?.commonData?.itemTotal}
            </Text>
          </View>
               <View style={{ flexDirection: 'row', justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
           
            <Text
              style={{
                fontSize: 13,
                color: '#000000',
              }}>
              BWorth Smart Coin
            </Text>
            <Text
              style={{
                color: '#000000',
                fontWeight: '600',
                fontSize: 13,
              }}>
              ₹ {data?.commonData?.superCoins}
            </Text>
          </View>
      
        
          <View style={{ flexDirection: 'row', justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
            <Text
              style={{
                fontSize: 13,
                color: '#000000',
              }}>
              Handling charge
            </Text>
            <Text
              style={{
                color: '#000000',
                fontWeight: '600',
              }}>
              ₹ {data?.commonData?.handlingCharge}
            </Text>
          </View>
          <View style={{ flexDirection: 'row', justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
            <Text
              style={{
                fontSize: 13,
                color: '#000000',
              }}>
              Delivery charge
            </Text>
            <Text
              style={{
                color: '#000000',
                fontWeight: '500',
              }}>
              ₹ {data?.commonData?.deliveryCharge}
            </Text>
          </View>
      
          <View style={{ flexDirection: 'row', justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
            <Text
              style={{
                fontSize: 13,
                fontWeight: 'bold',
                color: '#000000',
              }}>
              Bill total
            </Text>
            <Text
              style={{
                color: '#000000',
                fontWeight: 'bold',
              }}>
              ₹ {data?.commonData?.billTotal}
            </Text>
          </View>
          <View
            style={{
              height: 1,
              backgroundColor: 'grey',
              width: '100%',
              marginVertical: 20,
            }}
          />
          <Text style={{ fontSize: 17, fontWeight: 'bold', color: '#000000' }}>
            Order details
          </Text>
          <View style={{ display: 'flex', flexDirection: 'column' }}>
            <Text
              style={{
                fontSize: 13,
                fontWeight: 'bold',
                marginTop: 20,
                color: '#000000',
              }}>
              Order Id
            </Text>
            <Text
              style={{
                marginTop: 4,
                // fontWeight: 'bold',
                color: '#000000',
              }}>
              BWO{data?.commonData?.orderId.toUpperCase()}
            </Text>
          </View>
          <View style={{ display: 'flex', flexDirection: 'column' }}>
            <Text
              style={{
                fontSize: 13,
                marginTop: 20,
                color: '#000000',
                 fontWeight: 'bold',
              }}>
              Payment Mode
            </Text>
            <Text style={{ marginTop: 10, color: '#000000' }}>
              {data?.commonData?.payment}
            </Text>
          </View>
          <View style={{ display: 'flex', flexDirection: 'column' }}>
            <Text
              style={{
                fontSize: 13,
                marginTop: 20,
                color: '#000000', fontWeight: 'bold',
              }}>
              Deliver to
            </Text>
            <Text style={{ marginTop: 10, color: '#000000' }}>
              {data?.commonData?.deliverAddress}
            </Text>
          </View>
          <View style={{ display: 'flex', flexDirection: 'column' }}>
            <Text
              style={{
                fontSize: 13,
                marginTop: 20,
                color: '#000000', fontWeight: 'bold',
              }}>
              Order placed
            </Text>
            <Text
              style={{
                marginTop: 10,
                // fontWeight: 'bold',
                color: '#000000',
              }}>
              {data?.commonData?.orderPlaced}
            </Text>
          </View>
          <Button
            title={'Continue Payment'}
            onPress={Submit}
            background={true}
            style={{
              marginTop: '10%',
              width: '100%',
              alignSelf: 'center',
              borderRadius: 10,
            }}
          />
        </ScrollView>
      </View>
    </View>

  );
};