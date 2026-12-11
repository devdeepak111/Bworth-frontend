import { useState, useEffect } from 'react';
import { FlatList, ScrollView, Text, ToastAndroid, View } from 'react-native';
import Header from '../../components/Header';
import TopHorizontal from '../../components/TopHorizontal';
import ProductListCmp from '../../components/ProductListCmp';
import { widthPrecent } from '../utils/responsive';
import { useDispatch, useSelector } from 'react-redux';
import Api from '../../redux/Api';

import {
  getProudctDetails,
  setProducts,
} from '../../redux/feature/featuresSlice';
import { useNavigation } from '@react-navigation/native';
import Loading from '../../custom';
import storage from '../utils/storageService';

const ProductsList = ({ route }) => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const { products, productDetail, isLoading, isError } = useSelector(
    state => state.feature,
  );

  const [selectedFilter, setSelectedFilter] = useState(null);

  const addtofavoriotlist = async item => {
    try {
      const filter = products.map(items => {
        if (items.productId === item.productId) {
          return {
            ...item,
            favourite: !item?.favourite,
          };
        } else {
          return items;
        }
      });
      const endPoint = 'addFavourite';
      const user_id = await storage.getItem(storage.use_id);
      console.log("use_O",user_id);

      const data = {
        productId: item?.productId ?? item?.id ,
        loginId: user_id,
        favourite: true,
      };
          console.log("use_data",data);
      if (!item?.favourite) {
        const response = await Api.postRequest(endPoint, data);
        if (response?.data) {
          dispatch(setProducts(filter));

          ToastAndroid.show(
            'Product added to favourite list',
            ToastAndroid.SHORT,
          );
        } else {
          ToastAndroid.show(
            response?.message ?? 'Item Already exist',
            ToastAndroid.SHORT,
          );
        }
      } else {
        const endPoint = `deleteAddFavouritesByLoginId?loginId=${user_id}&productId=${item?.productId}`;
        const response = await Api.deleteRequest(endPoint);
        if (response?.message == 'Favourites deleted successfully') {
          dispatch(setProducts(filter));
          ToastAndroid.show(response.message, ToastAndroid.SHORT);
        } else {
          ToastAndroid.show(response?.message, ToastAndroid.SHORT);
        }
      }
    } catch (err) {
      console.log('this is favriout error', err);
      ToastAndroid.show('Some thing went wrong', ToastAndroid.SHORT);
    }
  };

  const getProductDetail = async item => {
    console.log("id is --", item?.productId);
    console.log("did is --", item?.id);
    const endPoint = `getProductDetailsById?productId=${item?.productId ?? item?.id}`;
    dispatch(
      getProudctDetails({
        endPoint,
        navigation,
        id: item.productId,
        detail: false,
      }),
    );
  };

  const handleFilterSelect = filter => {
    console.log("Selected filter:", filter);
    setSelectedFilter(filter);
  };

  const filteredProducts = selectedFilter
    ? products.filter(product => product.Type === selectedFilter.filterName)
    : products;

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      {isLoading && <Loading />}
      <Header title={route?.params?.data?.[0]?.Brand} color={true} width={'35%'} />
      <ScrollView contentContainerStyle={{ paddingBottom: 15 }}>
        <TopHorizontal onPress={handleFilterSelect} />
        {filteredProducts && filteredProducts.length > 0 ? (
          <ProductListCmp
            onPressHeart={addtofavoriotlist}
            onPress={getProductDetail}
            data={filteredProducts}
          />
        ) : (
          <Text
            style={{
              color: 'black',
              alignSelf: 'center',
              fontSize: 18,
              marginTop: '80%',
            }}>
            No Products Found
          </Text>
        )}
      </ScrollView>
    </View>
  );
};

export default ProductsList;















