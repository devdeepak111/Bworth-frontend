// import { FlatList, Image, Text, TouchableOpacity, View } from 'react-native';
// import {
//   heightPercent as hp,
//   widthPrecent as wp,
// } from '../../screen/utils/responsive';
// const ProductListCmp = ({ data, onPress, onPressHeart }) => {
//   console.log("Props passed to ProductListCmp:", { data, onPress, onPressHeart });
//   return (
//     <FlatList
//       scrollEnabled={false}
//       data={data}
//       keyExtractor={(_, index) => index.toString()}
//       numColumns={2}
//       contentContainerStyle={{ paddingHorizontal: 10 }}
//       renderItem={({ item, index }) => {
//         return (
//           <TouchableOpacity
//             onPress={() => onPress(item)}
//             style={{
//               borderWidth: 1,
//               borderColor: '#e8e8e8',
//               width: wp(46),
//               marginHorizontal: wp(1),
//               marginVertical: wp(1),
//               borderRadius: 10,
//               padding: 10,
//             }}>
//             <View style={{ borderWidth: 0 }}>
//               <Image
//                 resizeMode="contain"
//                 style={{ height: 200, width: '100%' }}
//                 source={{ uri: !item?.productDetailsData ? item?.images[0] : item?.productDetailsData?.Image1 }}
//               />
             
//               <TouchableOpacity
//                 onPress={() => 
//                 onPressHeart(item)}
//                 style={{
//                   position: 'absolute',
//                   right: 8,
//                   top: 5
//                 }}>
//                 <Image
//                   tintColor={'#1DD8E0'}
//                   style={{ height: 22, width: 22 }}
//                   source={
//                     item?.favourite
//                       ? require('../../assets/heartfill.png')
//                       : require('../../assets/Heart.png')
//                   }
//                 />
//               </TouchableOpacity>
//             </View>
//             <View>
//               <Text
//                 numberOfLines={1}
//                 style={{
//                   color: '#000000',
//                   margin: 5,
//                   fontSize: 18,
//                   marginBottom: 5,
//                 }}>
//                 {item?.productName}
//               </Text>
//               {item?.productDescription && (
//                 <Text
//                   numberOfLines={1}
//                   style={{
//                     color: '#000000',
//                     marginLeft: 5,
//                     fontSize: 12,
//                     marginBottom: 5,
//                   }}>
//                   {item?.productDescription}
//                 </Text>
//               )}
//             </View>
//             <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
//               <Text style={{ fontSize: 18, color: '#20D1E1', fontWeight: '600' }}>
//                 {'₹' + `${item?.details?.[0]?.SellingPrice}`}
//               </Text>
//               <Text style={{ textDecorationLine: 'line-through', textDecorationStyle: 'solid', fontSize: 16, color: '#ccc', fontWeight: '600' }}>
//                 {'₹' + `${!item?.productDetailsData ? item?.details?.[0]?.Mrp : item?.Mrp}`}
//               </Text>
//             </View>


//           </TouchableOpacity>
//         )
//       }}
//     />
//   );
// };
// export default ProductListCmp;
import { FlatList, Image, Text, TouchableOpacity, View } from 'react-native';
import {
  heightPercent as hp,
  widthPrecent as wp,
} from '../../screen/utils/responsive';

const ProductListCmp = ({ data, onPress, onPressHeart }) => {
  console.log("Props passed to ProductListCmp:", { data, onPress, onPressHeart });
  return (
    <FlatList
      scrollEnabled={false}
      data={data}
      keyExtractor={(_, index) => index.toString()}
      numColumns={2}
      contentContainerStyle={{ paddingHorizontal: 10 }}
      renderItem={({ item, index }) => {
        return (
          <TouchableOpacity
            onPress={() => onPress(item)}
            style={{
              borderWidth: 1,
              borderColor: '#e8e8e8',
              width: wp(46),
              marginHorizontal: wp(1),
              marginVertical: wp(1),
              borderRadius: 10,
              padding: 10,
            }}>
            <View style={{ borderWidth: 0 }}>
              <Image
                resizeMode="contain"
                style={{ height: 200, width: '100%' }}
                source={{ uri: item?.Image1 || item?.images[0] || item?.productDetailsData?.Image1}}
              />
                          {/* <Image
               resizeMode="contain"
                style={{ height: 200, width: '100%' }}
                source={{ uri: !item?.productDetailsData ? item?.images[0] : item?.productDetailsData?.Image1 }}
              /> */}

              <TouchableOpacity
                onPress={() => onPressHeart(item)}
                style={{
                  position: 'absolute',
                  right: 8,
                  top: 5
                }}>
                <Image
                  tintColor={'#1DD8E0'}
                  style={{ height: 22, width: 22 }}
                  source={
                    item?.favourite
                      ? require('../../assets/heartfill.png')
                      : require('../../assets/Heart.png')
                  }
                />
              </TouchableOpacity>
            </View>
            <View>
              <Text
                numberOfLines={1}
                style={{
                  color: '#000000',
                  margin: 5,
                  fontSize: 18,
                  marginBottom: 5,
                }}>
                {item?.productName}
              </Text>
              {item?.productDescription && (
                <Text
                  numberOfLines={1}
                  style={{
                    color: '#000000',
                    marginLeft: 5,
                    fontSize: 12,
                    marginBottom: 5,
                  }}>
                  {item?.productDescription}
                </Text>
              )}
            </View>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
              <Text style={{ fontSize: 18, color: '#20D1E1', fontWeight: '600' }}>
                {'₹' + (item?.details?.[0]?.SellingPrice || item?.SellingPrice || 'N/A')}
              </Text>
              <Text style={{ textDecorationLine: 'line-through', textDecorationStyle: 'solid', fontSize: 16, color: '#ccc', fontWeight: '600' }}>
                {'₹' + (item?.details?.[0]?.Mrp || item?.Mrp || 'N/A')}
              </Text>
            </View>
          </TouchableOpacity>
        )
      }}
    />
  );
};

export default ProductListCmp;
