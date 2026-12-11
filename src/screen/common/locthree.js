import React, {useState, useEffect} from 'react';
import {PermissionsAndroid, Platform} from 'react-native';
import {heightPercent as hp, widthPrecent as wp} from '../utils/responsive';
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
import styles from '../utils/Styles';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Button from '../../components/Button';
import {check, PERMISSIONS, request, RESULTS} from 'react-native-permissions';
import Geolocation from 'react-native-geolocation-service';
import storage from '../utils/storageService';
import Loading from '../../custom';

import { useFocusEffect } from '@react-navigation/native';
import Api from '../../redux/Api';
export default locthree = ({navigation}) => {
    const [modalVisible, setModalVisible] = useState(false);
  const GOOGLE_API_KEY = 'AIzaSyAB_BiabQVCPTNCPgbszH4XXypbJImS4HE';
  const [loading, setLoading] = useState(false);
  const [addressType, setAddressType] = useState("Home");
 
  const [inputs, setInputs] = useState({
    name: undefined,
    number: undefined,
    hNo: undefined,
    roadnameArea: undefined,
    city: undefined,
    state: undefined,
    pincode: undefined,
  });

  // console.log("inputs?.pincode",inputs?.pincode)
  useFocusEffect(
    React.useCallback(() => {
      getAddress()
    }, [])
  )

  const getAddress = async () => {
      const phone = await storage.getItem(storage.PHONE);
    try {
      setLoading(true);
      const use_id = await storage.getItem(storage.use_id);
      const endPoint = `getPickupAddressById?loginId=${use_id}`;
      const response = await Api.getRequest(endPoint);
      if (response?.data?.length !== 0) {
        const data = response?.data[response?.data.length - 1]
        console.log("data?.pinCode", data?.pinCode)
        setInputs({
          ...inputs,
          hNo: data?.houseNumberBuildingName,
          number: phone,
          state: data?.state,
          city: data?.City,
          name: data?.fullName,
          roadnameArea: data?.roadNameArea,
          pincode: data?.pinCode
        })
        setAddressType(data?.typeAddress)
      }
      setLoading(false);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  const checkLocationPermission = async () => {
    setModalVisible(false);
    setLoading(true);
    const permission =
      Platform.OS === 'ios'
        ? PERMISSIONS.IOS.LOCATION_WHEN_IN_USE
        : PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;
    console.log('thi is resp');
    const result = await check(permission);
    console.log(result);
    if (result === RESULTS.DENIED) {
      const requestResult = await request(permission);
      handlePermissionResult(requestResult);
    } else {
      handlePermissionResult(result);
    }
  };

  const handlePermissionResult = result => {
    if (result === RESULTS.GRANTED) {
      Geolocation.getCurrentPosition(
        async position => {
          const { latitude, longitude } = position.coords;
          const geocodeResponse = await fetch(
            `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${GOOGLE_API_KEY}`,
          );
          const geocodeData = await geocodeResponse.json();
          const address =
            geocodeData.results[0]?.formatted_address || 'Unknown location';
          setInputs({ ...inputs, hNo: address });
          setLoading(false);
        },
        error => {
          console.log(error);
          setLoading(false);
        },
        { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 },
      );
    } else {
      setLoading(false);
    }
  };
  const handleModalClose = () => {
    setModalVisible(false);
  };

  const handleInputs = (key, text) => {
    setInputs(prev => ({ ...prev, [key]: text }));
  };

  // const [modalVisible, setModalVisible] = useState(false);
  // const GOOGLE_API_KEY = 'AIzaSyAB_BiabQVCPTNCPgbszH4XXypbJImS4HE';
  // const [location, setLocation] = useState(null);
  // const [loading, setLoading] = useState(false);
  // const [selectedAddress, setSelectedAddress] = useState('');
  // const [pincode, setPincode] = useState(null);
  // const [latlong, setLatlong] = useState({
  //   latitude: '',
  //   longitude: '',
  // });
  // const navigateonOK = () => {
  //   // Handle form submission logic here
  //   navigation.goBack();
  // };
  // useEffect(() => {
  //   getAddess();
  //   getPincode();
  // }, []);
  // const getPincode = async () => {
  //   const pincode = await storage.getItem(storage.PINCODE);
  //   if (pincode) {
  //     setPincode(pincode);
  //   }
  // };

  // const getAddess = async () => {
  //   const addres = await storage.getItem(storage.Address);
  //   setSelectedAddress(addres);
  // };
  // const checkLocationPermission = async () => {
  //   setModalVisible(false);
  //   setLoading(true);
  //   const permission =
  //     Platform.OS === 'ios'
  //       ? PERMISSIONS.IOS.LOCATION_WHEN_IN_USE
  //       : PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;
  //   console.log('thi is resp');
  //   const result = await check(permission);
  //   console.log(result);

  //   if (result === RESULTS.DENIED) {
  //     const requestResult = await request(permission);
  //     handlePermissionResult(requestResult);
  //   } else {
  //     handlePermissionResult(result);
  //   }
  // };

  // const handlePermissionResult = result => {
  //   if (result === RESULTS.GRANTED) {
  //     Geolocation.getCurrentPosition(
  //       async position => {
  //         const {latitude, longitude} = position.coords;
  //         const geocodeResponse = await fetch(
  //           `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${GOOGLE_API_KEY}`,
  //         );
  //         const geocodeData = await geocodeResponse.json();
  //         const address =
  //           geocodeData.results[0]?.formatted_address || 'Unknown location';
  //         setSelectedAddress(address);

  //         getPincodeFromCoordinates(latitude, longitude);
  //         setLatlong({
  //           latitude: latitude,
  //           longitude: longitude,
  //         });
  //         setLoading(false);
  //         // navigateonOK();
  //       },
  //       error => {
  //         console.log(error);
  //         // navigateonOK();
  //         setLoading(false);
  //       },
  //       {enableHighAccuracy: true, timeout: 15000, maximumAge: 10000},
  //     );
  //   } else {
  //     setLoading(false);
  //   }
  // };
  // const handleModalClose = () => {
  //   setModalVisible(false);
  // };
  // const handleSubmit = () => {
  //   navigation.navigate('locfour');
  // };
  // const getPincodeFromCoordinates = async (latitude, longitude) => {
  //   try {
  //     const response = await axios.get(
  //       'https://maps.googleapis.com/maps/api/geocode/json',
  //       {
  //         params: {
  //           latlng: `${latitude},${longitude}`,
  //           key: GOOGLE_API_KEY,
  //         },
  //       },
  //     );

  //     const results = response.data.results;

  //     if (results.length > 0) {
  //       const addressComponents = results[0].address_components;
  //       const postalCodeComponent = addressComponents.find(component =>
  //         component.types.includes('postal_code'),
  //       );
  //       if (postalCodeComponent) {
  //         try {
  //           setPincode(postalCodeComponent.long_name);
  //         } catch (err) {
  //           console.log(err);
  //         }
  //       } else {
  //         return 'No postal code found';
  //       }
  //     } else {
  //       return 'No results found';
  //     }
  //   } catch (error) {
  //     console.error('Error fetching postal code:', error);
  //     return 'Error fetching postal code';
  //   }
  // };
  // const [inputs, setInputs] = useState({
  //   hNo: '',
  //   floor: '',
  //   towerb: '',
  //   NearBy: '',
  // });
  // const handleInputs = (key, text) => {
  //   setInputs(prev => ({...prev, [key]: text}));
  // };

//   return (
//     <View style={{flex: 1}}>
//       {loading && <Loading />}
//       <ScrollView>
//         <Text
//           style={{
//             fontSize: 17,
//             textAlign: 'center',
//             marginTop: 20,
//             fontWeight: 'bold',
//             marginBottom: 20,
//             color: '#000000',
//           }}>
//           Select your Pickup Location
//         </Text>

//         <View
//           style={{
//             flexDirection: 'row',
//             borderWidth: 0,
//             justifyContent: 'space-between',
//             marginLeft: '0%',
//             paddingHorizontal: 20,
//             marginTop: 20,
//           }}>
//           <View style={{borderWidth: 0, width: '60%'}}>
//             <View style={{flexDirection: 'row', alignItems: 'center'}}>
//               <MaterialIcons name="my-location" size={16} color={'#2AAFE5'} />
//               <Text
//                 style={{
//                   fontSize: 16,
//                   color: '#2AAFE5',
//                   fontWeight: '500',
//                   marginLeft: 5,
//                 }}>
//                 Current location
//               </Text>
//             </View>
//             <Text
//               style={{
//                 fontSize: 12,
//                 marginLeft: '9%',
//                 width: '100%',
//                 color: '#000000',
//               }}>
//               Enable your current location for better services
//             </Text>
//           </View>
//           <TouchableOpacity
//             onPress={() => setModalVisible(true)}
//             style={{
//               borderWidth: 1,
//               borderColor: '#2AAFE5',
//               borderRadius: 5,
//               alignItems: 'center',
//               height: hp(4.5),
//               justifyContent: 'center',
//               width: '30%',
//             }}>
//             <Text style={{color: '#2AAFE5', fontWeight: 'bold', fontSize: 12}}>
//               Enable
//             </Text>
//           </TouchableOpacity>
//         </View>
//         <View style={{padding: 20}}>
//           {selectedAddress && (
//             <View>
//               <View
//                 style={{
//                   display: 'flex',
//                   flexDirection: 'row',
//                   alignItems: 'center',
//                   // marginTop: '15%',
//                   height: 100,
//                 }}>
//                 <Image source={require('../../assets/loc.png')} />
//                 <Text
//                   style={{
//                     color: '#00000099',
//                     fontSize: 14,
//                     marginLeft: 10,
//                     marginTop: 2,
//                     fontWeight: '500',
//                     lineHeight: 20,
//                     width: '90%',
//                   }}>
//                   {selectedAddress}
//                 </Text>
//               </View>
//             </View>
//           )}
//         </View>

//         <Text
//           style={{
//             color: '#95989A',
//             fontSize: 15,
//             fontWeight: '400',
//             marginLeft: 20,
//             marginTop: 40,
//           }}>
//           House Number
//         </Text>

//         <View
//           style={{
//             borderWidth: 0.6,
//             borderColor: '#2AAFE5',
//             marginTop: 5,
//             borderRadius: 12,
//             // padding: 12,
//             paddingLeft: '2%',
//             flexDirection: 'row',
//             alignItems: 'center',
//             marginLeft: 18,
//             marginRight: 40,
//             marginBottom: 20,
//             height: hp(5),
//           }}>
//           <TextInput
//             value={inputs.hNo}
//             onChangeText={te => handleInputs('hNo', te)}
//             style={{color: '#000', height: '100%', width: '100%'}}
//             placeholder="D-44404"
//             placeholderTextColor={'#95989A'}
//           />
//           {/* <Ionicons name="ios-search" size={24} color="black" /> */}
//         </View>
//         <Text
//           style={{
//             color: '#95989A',
//             fontSize: 15,
//             fontWeight: '400',
//             marginLeft: 20,
//             marginTop: 0,
//           }}>
//           Floor
//         </Text>

//         <View
//           style={{
//             borderWidth: 0.6,
//             borderColor: '#2AAFE5',
//             marginTop: 5,
//             borderRadius: 12,
//             paddingLeft: '2%',
//             flexDirection: 'row',
//             alignItems: 'center',
//             marginLeft: 18,
//             marginRight: 40,
//             marginBottom: 20,
//             height: hp(5),
//           }}>
//           <TextInput
//             value={inputs.floor}
//             onChangeText={te => handleInputs('floor', te)}
//             style={{color: '#000', height: '100%', width: '100%'}}
//             placeholder="13"
//             placeholderTextColor={'#95989A'}
//           />
//           {/* <Ionicons name="ios-search" size={24} color="black" /> */}
//         </View>
//         <Text
//           style={{
//             color: '#95989A',
//             fontSize: 15,
//             fontWeight: '400',
//             marginLeft: 20,
//             marginTop: 0,
//           }}>
//           Tower Block (optional)
//         </Text>

//         <View
//           style={{
//             borderWidth: 0.6,
//             borderColor: '#2AAFE5',
//             marginTop: 5,
//             borderRadius: 12,
//             paddingLeft: '2%',
//             flexDirection: 'row',
//             alignItems: 'center',
//             marginLeft: 18,
//             marginRight: 40,
//             marginBottom: 20,
//             height: hp(5),
//           }}>
//           <TextInput
//             value={inputs.towerb}
//             onChangeText={te => handleInputs('towerb', te)}
//             style={{color: '#000', height: '100%', width: '100%'}}
//             placeholder="Raj Nager Extenstion"
//             placeholderTextColor={'#95989A'}
//           />
//           {/* <Ionicons name="ios-search" size={24} color="black" /> */}
//         </View>

//         <Text
//           style={{
//             color: '#95989A',
//             fontSize: 15,
//             fontWeight: '400',
//             marginLeft: 20,
//             marginTop: 0,
//           }}>
//           Near by
//         </Text>

//         <View
//           style={{
//             borderWidth: 0.6,
//             borderColor: '#2AAFE5',
//             marginTop: 5,
//             borderRadius: 12,
//             paddingLeft: '2%',
//             flexDirection: 'row',
//             alignItems: 'center',
//             marginLeft: 18,
//             marginRight: 40,
//             marginBottom: 20,
//             height: hp(5),
//           }}>
//           <TextInput
//             value={inputs.NearBy}
//             onChangeText={te => handleInputs('NearBy', te)}
//             style={{color: '#000', height: '100%', width: '100%'}}
//             placeholder="Siv Mandir"
//             placeholderTextColor={'#95989A'}
//           />
//           {/* <Ionicons name="ios-search" size={24} color="black" /> */}
//         </View>
//         {/* <TouchableOpacity
//         onPress={handleSubmit}
//         style={{
//           backgroundColor: '#3A86EC',
//           borderRadius: 15,
//           padding: 10,
//           width: 350,
//           marginLeft: 30,
//           borderColor: '#BABABA', // Added border color
//           borderWidth: 1,
//           marginBottom: 10,
//           marginTop: 40,
//           height: 50,
//         }}>
//         <Text
//           style={{
//             color: 'white',
//             fontSize: 18,
//             textAlign: 'center',
//             fontWeight: 'bold',
//           }}>
//           Continue
//         </Text>
//       </TouchableOpacity> */}
//         <Button
//           background={true}
//           onPress={async () => {
//             // navigation.navigate('locfour');
//             const use_id = await storage.getItem(storage.use_id);
//             if (!inputs.hNo) {
//               ToastAndroid.show(
//                 'Please Enter house number',
//                 ToastAndroid.SHORT,
//               );
//             }
//             if (!inputs.floor) {
//               ToastAndroid.show(
//                 'please enter your floor number',
//                 ToastAndroid.SHORT,
//               );
//               return;
//             }
//             if (!inputs.NearBy) {
//               ToastAndroid.show('please enter your NearBy', ToastAndroid.SHORT);
//               return;
//             }
//             try {
//               setLoading(true);
//               const endPoint = 'addPickupAddress';
//               const data = {
//                 loginId: use_id,
//                 houseNumber: inputs.hNo,
//                 floor: 13,
//                 towerBlock: inputs.towerb,
//                 nearBy: inputs.NearBy,
//                 address: selectedAddress,
//                 pinCode: pincode,
//               };
//               const response = await Api.postRequest(endPoint, data);
//               if (response.data) {
//                 navigation.goBack();
//                 ToastAndroid.show('Address updated', ToastAndroid.SHORT);
//               }
//               setLoading(false);
//             } catch (err) {
//               console.log(err);
//               setLoading(false);
//             }
//           }}
//           style={{
//             borderWidth: 0.6,
//             borderColor: '#2AAFE5',
//             marginTop: 5,
//             borderRadius: 12,
//             // padding: 12,
//             flexDirection: 'row',
//             alignItems: 'center',
//             marginLeft: 18,
//             marginRight: 40,
//             marginBottom: 20,
//             height: hp(5),
//           }}
//           title={'Continue'}
//           textStyle={{
//             fontSize: 16,
//           }}
//         />
//         <View
//           style={{
//             flex: 1,
//             justifyContent: 'center',
//             alignItems: 'center',
//           }}>
//           {/* <TouchableOpacity 
//             style={{
//               borderWidth: 1,
//               borderColor: '#2AAFE5',
//               padding: 10,
//               borderRadius: 5,
//               alignItems: 'center',
//               marginLeft: 110
//             }} 
//             onPress={() => setModalVisible(true)}
//           >
//             <Text style={{ color: '#2AAFE5' }}>Enable</Text>
//           </TouchableOpacity> */}

//           <Modal
//             transparent={true}
//             visible={modalVisible}
//             onRequestClose={() => setModalVisible(false)}>
//             <View
//               style={{
//                 flex: 1,
//                 justifyContent: 'center',
//                 alignItems: 'center',
//                 backgroundColor: 'rgba(0, 0, 0, 0.5)',
//               }}>
//               <View
//                 style={{
//                   width: 300,
//                   padding: 20,
//                   backgroundColor: 'white',
//                   borderRadius: 10,
//                   alignItems: 'center',
//                 }}>
//                 <Text
//                   style={{fontSize: 15, fontStyle: 'italic', color: '#000000'}}>
//                   For a better experience.turn on device location. Which uses
//                   Google's location service
//                 </Text>
//                 <View
//                   style={{
//                     flexDirection: 'row',
//                     width: '60%',
//                     justifyContent: 'space-between',
//                     marginTop: hp(4),
//                     paddingBottom: '1%',
//                   }}>
//                   <TouchableOpacity style={{}} onPress={handleModalClose}>
//                     <Text
//                       style={{
//                         color: '#2AAFE5',
//                         fontWeight: 'bold',
//                         fontSize: 15,
//                       }}>
//                       No,thanks
//                     </Text>
//                   </TouchableOpacity>
//                   <TouchableOpacity onPress={checkLocationPermission}>
//                     <Text
//                       style={{
//                         color: '#2AAFE5',
//                         fontWeight: 'bold',
//                         fontSize: 16,
//                       }}>
//                       OK
//                     </Text>
//                   </TouchableOpacity>
//                 </View>
//                 {/* {location && (
//           <Text style={{ marginTop: 20,
//       color: 'black',
//       fontWeight: 'bold',}}>
//             Latitude: {location.latitude}, Longitude: {location.longitude}
//           </Text>
//         )} */}
//               </View>
//             </View>
//           </Modal>
//         </View>
//       </ScrollView>
//     </View>
//   );
// };
return (
    <View style={{ flex: 1 }}>
      <Text
        style={{
          fontSize: 17,
          textAlign: 'center',
          fontWeight: 'bold',
          color: '#000000',
          padding: 20
        }}>
        Add Your Pickup Details
      </Text>
      {loading && <Loading />}
      <ScrollView style={{ padding: 25, paddingTop: 5 }} showsVerticalScrollIndicator={false}>
        <View
          style={{
            flexDirection: 'row',
            borderWidth: 0,
            justifyContent: 'space-between',
          }}>
          <View style={{ borderWidth: 0, width: '60%' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <MaterialIcons name="my-location" size={16} color={'#2AAFE5'} />
              <Text
                style={{
                  fontSize: 16,
                  color: '#2AAFE5',
                  fontWeight: '500',
                  marginLeft: 5,
                }}>
                Current location
              </Text>
            </View>
            <Text
              style={{
                fontSize: 12,
                marginLeft: '9%',
                width: '100%',
                color: '#000000',
              }}>
              Enable your current location for better services
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => setModalVisible(true)}
            style={{
              borderWidth: 1,
              borderColor: '#2AAFE5',
              borderRadius: 5,
              alignItems: 'center',
              height: hp(4.5),
              justifyContent: 'center',
              width: '30%',
            }}>
            <Text style={{ color: '#2AAFE5', fontWeight: 'bold', fontSize: 12 }}>
              Enable
            </Text>
          </TouchableOpacity>
        </View>
        <View style={{ width: "100%", marginTop: 20 }} >
          <Text
            style={{
              color: '#95989A',
              fontSize: 15,
              fontWeight: '400',
            }}>
            Full Name
          </Text>
          <View
            style={{
              borderWidth: 0.6,
              borderColor: '#2AAFE5',
              marginTop: 5,
              borderRadius: 12,
              paddingLeft: '2%',
              flexDirection: 'row',
              alignItems: 'center',
              height: hp(5),
              width: "100%"
            }}>
            <TextInput
              value={inputs.name}
              onChangeText={te => handleInputs('name', te)}
              style={{ color: '#000', height: '100%', width: '100%' }}
              placeholder="Enter name"
              placeholderTextColor={'#95989A'}
            />
          </View>
        </View>

        <View style={{ width: "100%", marginTop: 10 }} >
          <Text
            style={{
              color: '#95989A',
              fontSize: 15,
              fontWeight: '400',
            }}>
            Phone Number
          </Text>
          <View
            style={{
              borderWidth: 0.6,
              borderColor: '#2AAFE5',
              marginTop: 5,
              borderRadius: 12,
              paddingLeft: '2%',
              flexDirection: 'row',
              alignItems: 'center',
              height: hp(5),
              width: "100%"
            }}>
            <TextInput
              keyboardType='numeric'
              value={inputs.number}
              onChangeText={te => handleInputs('number', te)}
              style={{ color: '#000', height: '100%', width: '100%' }}
              placeholder="Enter Number"
              placeholderTextColor={'#95989A'}
            />
          </View>
        </View>
        <View style={{ width: "100%", marginTop: 10 }} >
          <Text
            style={{
              color: '#95989A',
              fontSize: 15,
              fontWeight: '400',
            }}>
            State
          </Text>
          <View
            style={{
              borderWidth: 0.6,
              borderColor: '#2AAFE5',
              marginTop: 5,
              borderRadius: 12,
              paddingLeft: '2%',
              flexDirection: 'row',
              alignItems: 'center',
              height: hp(5),
              width: "100%"
            }}>
            <TextInput
              value={inputs.state}
              onChangeText={te => handleInputs('state', te)}
              style={{ color: '#000', height: '100%', width: '100%' }}
              placeholder="Enter State"
              placeholderTextColor={'#95989A'}
            />
          </View>
        </View>

        <View style={{ width: "100%", marginTop: 10 }} >
          <Text
            style={{
              color: '#95989A',
              fontSize: 15,
              fontWeight: '400',
            }}>
            City
          </Text>
          <View
            style={{
              borderWidth: 0.6,
              borderColor: '#2AAFE5',
              marginTop: 5,
              borderRadius: 12,
              paddingLeft: '2%',
              flexDirection: 'row',
              alignItems: 'center',
              height: hp(5),
              width: "100%"
            }}>
            <TextInput
              value={inputs.city}
              onChangeText={te => handleInputs('city', te)}
              style={{ color: '#000', height: '100%', width: '100%' }}
              placeholder="Enter City"
              placeholderTextColor={'#95989A'}
            />
          </View>
        </View>
        <View style={{ width: "100%", marginTop: 10 }} >
          <Text
            style={{
              color: '#95989A',
              fontSize: 15,
              fontWeight: '400',
            }}>
            House Number, Building Name
          </Text>
          <View
            style={{
              borderWidth: 0.6,
              borderColor: '#2AAFE5',
              marginTop: 5,
              borderRadius: 12,
              paddingLeft: '2%',
              flexDirection: 'row',
              alignItems: 'center',
              height: hp(5),
              width: "100%"
            }}>
            <TextInput
              value={inputs.hNo}
              onChangeText={te => handleInputs('hNo', te)}
              style={{ color: '#000', height: '100%', width: '100%' }}
              placeholder="Enter House number"
              placeholderTextColor={'#95989A'}
            />
          </View>
        </View>
        <View style={{ width: "100%", marginTop: 10 }} >
          <Text
            style={{
              color: '#95989A',
              fontSize: 15,
              fontWeight: '400',
            }}>
            Road name, Areas
          </Text>
          <View
            style={{
              borderWidth: 0.6,
              borderColor: '#2AAFE5',
              marginTop: 5,
              borderRadius: 12,
              paddingLeft: '2%',
              flexDirection: 'row',
              alignItems: 'center',
              height: hp(5),
              width: "100%"
            }}>
            <TextInput
              value={inputs.roadnameArea}
              onChangeText={te => handleInputs('roadnameArea', te)}
              style={{ color: '#000', height: '100%', width: '100%' }}
              placeholder="Enter Area"
              placeholderTextColor={'#95989A'}
            />
          </View>
        </View>
        <View style={{ width: "100%", marginTop: 10 }} >
          <Text
            style={{
              color: '#95989A',
              fontSize: 15,
              fontWeight: '400',
            }}>
            Pincode
          </Text>
          <View
            style={{
              borderWidth: 0.6,
              borderColor: '#2AAFE5',
              marginTop: 5,
              borderRadius: 12,
              paddingLeft: '2%',
              flexDirection: 'row',
              alignItems: 'center',
              height: hp(5),
              width: "100%"
            }}>
            <TextInput
              keyboardType='numeric'
              value={inputs?.pincode}
              onChangeText={te => handleInputs('pincode', te)}
              style={{ color: '#000', height: '100%', width: '100%' }}
              placeholder="Enter Pincode"
              placeholderTextColor={'#95989A'}
            />
          </View>
        </View>

        <View style={{ width: "100%", marginTop: 10 }} >
          <Text
            style={{
              color: '#95989A',
              fontSize: 15,
              fontWeight: '400',
            }}>
            Address Type
          </Text>
          <View
            style={{
              marginTop: 10,
              flexDirection: 'row',
              alignItems: 'center',
              width: "100%",
              flexDirection: "row",
              gap: 15,
              alignItems: "center"
            }}>
            <Pressable onPress={() => setAddressType("Home")} style={{ width: "25%", padding: 8, borderRadius: 6, borderWidth: 1, borderColor: addressType == "Home" ? "#2AAFE5" : '#000', alignItems: "center", justifyContent: "center" }}>
              <Text style={{ color: addressType == "Home" ? "#2AAFE5" : '#000', fontWeight: "500" }}>Home</Text>
            </Pressable>
            <Pressable onPress={() => setAddressType("Office")} style={{ width: "25%", padding: 8, borderRadius: 6, borderWidth: 1, borderColor: addressType == "Office" ? "#2AAFE5" : '#000', alignItems: "center", justifyContent: "center" }}>
              <Text style={{ color: addressType == "Office" ? "#2AAFE5" : '#000', fontWeight: "500" }}>Office</Text>
            </Pressable>
             <Pressable onPress={() => setAddressType("Others")} style={{ width: "25%", padding: 8, borderRadius: 6, borderWidth: 1, borderColor: addressType == "Others" ? "#2AAFE5" : '#000', alignItems: "center", justifyContent: "center" }}>
              <Text style={{ color: addressType == "Others" ? "#2AAFE5" : '#000', fontWeight: "500" }}>Others</Text>
            </Pressable>
          </View>
        </View>

        <Button
          background={true}
          onPress={async () => {
            const use_id = await storage.getItem(storage.use_id);
            console.log('Inputs--', inputs);

            if (!inputs.name || !inputs.hNo || !inputs.number || !inputs.roadnameArea || !inputs.city || !inputs.state || !inputs.pincode) {
      ToastAndroid.show('All fields are required', ToastAndroid.SHORT);
      return;
    }
            try {
              setLoading(true);
              const endPoint = 'addPickupAddress';
              const data = {
                loginId: use_id,
                phoneNumber: inputs.number,
                fullName: inputs.name,
                City: inputs?.city,
                state: inputs?.state,
                houseNumberBuildingName: inputs.hNo,
                roadNameArea: inputs?.roadnameArea,
                typeAddress: addressType,
                pinCode: inputs?.pincode,
              };
              const response = await Api.postRequest(endPoint, data);
              if (response.data) {
                // navigation.navigate('cartCheckout', { inputs });
               navigation.navigate('Dashboard');
                ToastAndroid.show('Your pickup request has been successfully received.', ToastAndroid.SHORT);
              }
              setLoading(false);
            } catch (err) {
              console.log(err);
              setLoading(false);
            } finally {
              setLoading(false);
            }
          }}
          style={{
            borderWidth: 0.6,
            borderColor: '#2AAFE5',
            marginVertical: 25,
            borderRadius: 12,
            flexDirection: 'row',
            alignItems: 'center',
            height: hp(5),
            width: "100%"
          }}
          title={'Continue'}
          textStyle={{
            fontSize: 16,
          }}
        />
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <Modal
            transparent={true}
            visible={modalVisible}
            onRequestClose={() => setModalVisible(false)}>
            <View
              style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: 'rgba(0, 0, 0, 0.5)',
              }}>
              <View
                style={{
                  width: 300,
                  padding: 20,
                  backgroundColor: 'white',
                  borderRadius: 10,
                  alignItems: 'center',
                }}>
                <Text
                  style={{ fontSize: 15, fontStyle: 'italic', color: '#000000' }}>
                  For a better experience.turn on device location. Which uses
                  Google's location service
                </Text>
                <View
                  style={{
                    flexDirection: 'row',
                    width: '60%',
                    justifyContent: 'space-between',
                    marginTop: hp(4),
                    paddingBottom: '1%',
                  }}>
                  <TouchableOpacity style={{}} onPress={handleModalClose}>
                    <Text
                      style={{
                        color: '#2AAFE5',
                        fontWeight: 'bold',
                        fontSize: 15,
                      }}>
                      No,thanks
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={checkLocationPermission}>
                    <Text
                      style={{
                        color: '#2AAFE5',
                        fontWeight: 'bold',
                        fontSize: 16,
                      }}>
                      OK
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </Modal>
        </View>
      </ScrollView>
    </View>
  );
};
