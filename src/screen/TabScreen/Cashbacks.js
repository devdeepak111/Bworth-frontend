import React, { useState, useEffect } from 'react';
import moment from 'moment';
import {
  Text,
  View,
  ScrollView,
  ToastAndroid,
  FlatList,
} from 'react-native';
import Button from '../../components/Button';
import { heightPercent, widthPrecent } from '../utils/responsive';
import DashBordHeader from '../../components/DashBordHeader';
import storage from '../utils/storageService';
import Api from '../../redux/Api';
import Loading from '../../custom';
import { useSelector } from 'react-redux';
import { useFocusEffect } from '@react-navigation/native';

export default Cashback = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useFocusEffect(
    React.useCallback(() => {
      ApiCall();
    }, [])
  )

  const ApiCall = async () => {
    try {
      const user_id = await storage.getItem(storage.use_id);
      const endPoint = `getTransactionListById?loginId=${user_id}`;
      const response = await Api.getRequest(endPoint);
      if (response.data) {
        setData(response);
      } else {
        setData([])
        ToastAndroid.show('No Data Found', ToastAndroid.SHORT);
      }
      setLoading(false);
    } catch (err) {
      console.log(err);
      setLoading(false);
    }
  };
   const dateTime = moment(data.updatedAt);

  // Separate date
  const date = dateTime.format('YYYY-MM-DD'); // Extracts date

  // Add 330 minutes (5 hours and 30 minutes) to the time
  const updatedDateTime = dateTime.add(330, 'minutes');

  // Get updated time
  const updatedTime = updatedDateTime.format('HH:mm:SS');
  
  const TransactionItem = ({ item }) => (
    <View>
      <View
        style={{
          width: '100%',
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
        <View style={{ alignItems: 'flex-start' }}>
          <Text style={{ color: '#111111', fontSize: 16, fontWeight: '500' }}>
            {item.transactionDescription}  -  BW{item.orderId.toUpperCase()}  
          </Text>
          <Text style={{ color: 'grey', marginTop: 5, fontWeight: '500' }}>
         {date}  {updatedTime}
          </Text>
        </View>
        <Text
          style={{
            color:
              item.transactionDescription == 'Cashback Earned'
                ? '#1DD8E0'
                : '#E83D70',
            fontSize: 16,
            marginRight: '3%',
          }}>
          {item.transactionDescription == 'Cashback Earned'
            ? '+ ' + item.transactionAmount
            : '- ' + item.transactionAmount}
        </Text>
      </View>
      <View
        style={{
          height: 1,
          backgroundColor: '#E0E0E0',
          width: '100%',
          marginVertical: 10,
          marginTop: 20,
        }}
      />
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      {loading && <Loading />}
      <DashBordHeader />
      <ScrollView>
        <View style={{ height: 20 }} />
        <Button
          background={true}
          style={{
            backgroundColor: '#4B5EF3',
            borderRadius: 10,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.2,
            shadowRadius: 4,
            elevation: 4,
            alignItems: 'center',
            justifyContent: 'center',
            height: heightPercent(14),
            width: widthPrecent(90),
            alignSelf: 'center',
          }}
          title={`${!data?.total ? 0 : data?.total}`}
          textStyle={{
            fontSize: heightPercent(5),
          }}
        />
        <View style={{ width: '90%', alignSelf: 'center', marginTop: 30 }}>
          <FlatList
            data={data?.data}
            renderItem={TransactionItem}
            keyExtractor={(item, index) => index.toString()}
          />
          {data.length === 0 ? (
            <Text
              style={{
                color: 'black',
                fontSize: 20,
                alignSelf: 'center',
                marginTop: '30%',
              }}>
              No Data Found
            </Text>
          ) : null}
        </View>
      </ScrollView>
    </View>
  );
};
