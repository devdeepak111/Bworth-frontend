import React, { useState, useEffect } from 'react';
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
import Icon from 'react-native-vector-icons/FontAwesome';
import BottomImageBar from '../../components/bottomImageBar';
import BrandSection from '../../components/brand';
import NewCollectionSection from '../../components/newCollection';
import BestOffersSection from '../../components/bestOffers';
import styles from '../utils/Styles';

import Button from '../../components/Button';
import { FlatList } from 'react-native-gesture-handler';
import MoreProductSection from '../../components/MoreProductSection';
import DashBordHeader from '../../components/DashBordHeader';
import Api from '../../redux/Api';
import Loading from '../../custom';
import TopHorizontal from '../../components/TopHorizontal';
import { useNavigation } from '@react-navigation/native';
import { useDispatch } from 'react-redux';
import { setProducts } from '../../redux/feature/featuresSlice';

export default Home = () => {
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);
  const [newcollection, setNewCollection] = useState([]);
  const [fnewcollection, setNewfCollection] = useState([]);
  const [bestOffer, setBestOffer] = useState([]);
  const [fbestOffer, setfBestOffer] = useState([]);
  const [benner, setBenner] = useState([]);
  const [underBwallets, setUnderBwallets] = useState([]);
  const [funderBwallets, fsetUnderBwallets] = useState([]);
  const [brands, setBrands] = useState([]);
  const [fbrands, setfBrands] = useState([]);
    const [allProducts, setAllProducts] = useState([]);
    const [moreproductsection, setmoreproductsection] = useState([]);
  useEffect(() => {
    APiCall();
    getBrands();
    getAllProduct();
  }, []);
  const dispatch = useDispatch();
  const APiCall = async () => {
    try {
      setLoading(true);
      const getNewCollections = 'getNewCollections';
      const getBestOffers = 'getBestOffers';
      const getHomeBanners = 'getHomeBanners';
      const getUnderBwallets = 'getUnderBwallets';
      const banner = await Api.getRequest(getHomeBanners);
      setBenner(banner?.data);
      const collection = await Api.getRequest(getNewCollections);
      const bestOffers = await Api.getRequest(getBestOffers);

      const bewalledts = await Api.getRequest(getUnderBwallets);
      setNewCollection(collection.data);
      setNewfCollection(collection.data);
      setBestOffer(bestOffers?.data);
      setfBestOffer(bestOffers?.data);

      setUnderBwallets(bewalledts?.data);
      fsetUnderBwallets(bewalledts?.data);
      setLoading(false);
    } catch (err) {
      console.log('new Collection', err);
      setLoading(false);
    }
  };


  const getBrands = async () => {
    try {
      const response = await Api.getRequest('getBrandsList');

      setBrands(response?.data);
      setfBrands(response?.data);
    } catch (error) {
      console.log('this is error', error);
    }
  };
    const getAllProduct = async () => {
    try {
      const response = await Api.getRequest('getAllProductDetails');

      setAllProducts(response?.data);
      setAllProducts(response?.data);
    } catch (error) {
      console.log('this is error', error);
    }
  };
  const getProductListById = async endPoint => {
    try {
      console.log('this-- endpoint', endPoint);
      setLoading(true);
      const res = await Api.getRequest(endPoint);
      console.log("API Response:", res);
      console.log("API lengh:", res.data.length);
      if (res.data.length > 0) {
    
        dispatch(setProducts(res.data));
console.log("ee++");   
console.log('Navigating with data:', res.data);

        navigation.navigate('ProductList', { data:res.data });
      
      } else {
       
        ToastAndroid.show('No Product Found', ToastAndroid.SHORT);
      }
      setLoading(false);
    } catch (err) {
     
      ToastAndroid.show('No Product Found', ToastAndroid.SHORT);
      console.log(err);
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container2}>
      {loading && <Loading />}
      <DashBordHeader />
      <ScrollView style={{ paddingTop: 20 }}>
        <View>
          {/* <TopHorizontal
            onPress={items => {
              if (items.isIcon) {
                fsetUnderBwallets(underBwallets);
                setNewfCollection(newcollection);
                setfBestOffer(bestOffer);
                setfBrands(brands);
                return;
              }
              const newbwalledts = underBwallets.filter(
                item =>
                  item?.categoryType.toLowerCase() ==
                  items?.filterName.toLowerCase(),
              );
              fsetUnderBwallets(newbwalledts);
              const newCollections = newcollection.filter(
                item =>
                  item?.categoryType?.toLowerCase() ==
                  items?.filterName?.toLowerCase(),
              );
              const newBrans = bestOffer.filter(
                item =>
                  item?.categoryType?.toLowerCase() ==
                  items?.filterName.toLowerCase(),
              );
              const newBranss = brands.filter(
                item =>
                  item?.categoryType?.toLowerCase() ==
                  items?.filterName.toLowerCase(),
              );

              fsetUnderBwallets(items?.isIcon ? underBwallets : newbwalledts);
              setNewfCollection(items?.isIcon ? newcollection : newCollections);
              setfBestOffer(items?.isIcon ? bestOffer : newBrans);
              setfBrands(items?.isIcon ? bestOffer : newBranss);
            }}
          /> */}
        </View>

        <BottomImageBar banner={benner} />
        <BrandSection brands={fbrands} onPress={getProductListById} />
        <NewCollectionSection
          onPress={getProductListById}
          newcollection={fnewcollection ?? []}
        />
       
 
        <MoreProductSection
         
          onPress={getProductListById}
          moreproductsection={moreproductsection ?? []
          }
         />
      </ScrollView>
    </SafeAreaView>
  );
};
