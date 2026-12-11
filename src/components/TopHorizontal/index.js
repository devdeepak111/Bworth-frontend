// import {FlatList, Image, Text, TouchableOpacity} from 'react-native';
// import styles from '../../screen/utils/Styles';
// import {
//   widthPrecent as wp,
//   heightPercent as hp,
// } from '../../screen/utils/responsive';
// // import {useEffect, useState} from 'react';
// import Api from '../../redux/Api';

// // const horizontaldata = [
// //   {
// //     isIcon: true,
// //     icon: require('../../assets/icon/Frame14.png'),
// //   },
// //   {
// //     isIcon: false,
// //     title: 'Man',
// //   },
// //   {
// //     isIcon: false,
// //     title: 'Women',
// //   },
// //   {
// //     isIcon: false,
// //     title: 'Best Deals',
// //   },
// //   {
// //     isIcon: false,
// //     title: 'New Arrivals',
// //   },
// // ];
// // const TopHorizontal = ({onPress}) => {
// //   const [filterList, setFilterList] = useState([]);
// //   const [type, setype] = useState([]);
// //   useEffect(() => {
// //     getaFilters();
// //   }, []);
// //   const getaFilters = async () => {
// //     try {
// //       const endPoint = 'getHomeFilterLists';
// //       const response = await Api.getRequest(endPoint);
// //       setFilterList(response.data);
// //     } catch (error) {
// //       console.log('thississisiissii', error);
// //     }
// //   };
// //   return (
// //     <FlatList
// //       contentContainerStyle={styles.menuContainer}
// //       data={[
// //         {
// //           isIcon: true,
// //           icon: require('../../assets/icon/Frame14.png'),
// //         },
// //         ...filterList,
// //       ]}
// //       horizontal
// //       renderItem={({item, index}) => (
// //         <TouchableOpacity
// //           onPress={() => {
// //             onPress(item);
// //             setype(item);
// //           }}
// //           style={[
// //             styles.menuItem,
// //             {
// //               paddingHorizontal: !item.isIcon ? wp(5) : wp(2.5),
// //               borderRadius: item.isIcon ? 10 : 25,
// //               height: hp(4.6),
// //               borderColor:
// //                 item.filterName == type.filterName ? '#000' : '#E6E6E6',
// //             },
// //           ]}>
// //           {item.isIcon ? (
// //             <Image source={item.icon} />
// //           ) : (
// //             <Text style={styles.menuText}>{item.filterName}</Text>
// //           )}
// //         </TouchableOpacity>
// //       )}
// //     />
// //   );
// // };
// // export default TopHorizontal;
// import { useState ,useEffect} from 'react';
// const TopHorizontal = ({ onPress }) => {
//   const [filterList, setFilterList] = useState([]);
//   const [type, setype] = useState([]);

//   useEffect(() => {
//     getaFilters();
//   }, []);

//   const getaFilters = async () => {
//     try {
//       const endPoint = 'getHomeFilterLists';
//       const response = await Api.getRequest(endPoint);
//       setFilterList(response.data);
//     } catch (error) {
//       console.log('Error fetching filters', error);
//     }
//   };

//   return (
//     <FlatList
//       contentContainerStyle={styles.menuContainer}
//       data={[
//         {
//           isIcon: true,
//           icon: require('../../assets/icon/Frame14.png'),
//         },
//         ...filterList,
//       ]}
//       horizontal
//       renderItem={({ item }) => (
//         <TouchableOpacity
//           onPress={() => {
//             onPress(item); // Pass selected filter to parent
//             setype(item);
//           }}
//           style={[
//             styles.menuItem,
//             {
//               paddingHorizontal: !item.isIcon ? wp(5) : wp(2.5),
//               borderRadius: item.isIcon ? 10 : 25,
//               height: hp(4.6),
//               borderColor:
//                 item.filterName === type.filterName ? '#000' : '#E6E6E6',
//             },
//           ]}
//         >
//           {item.isIcon ? (
//             <Image source={item.icon} />
//           ) : (
//             <Text style={styles.menuText}>{item.filterName}</Text>
//           )}
//         </TouchableOpacity>
//       )}
//     />
//   );
// };
// export default TopHorizontal;
import { useState, useEffect } from 'react';
import { FlatList, Image, Text, TouchableOpacity } from 'react-native';
import styles from '../../screen/utils/Styles';
import { widthPrecent as wp, heightPercent as hp } from '../../screen/utils/responsive';
import Api from '../../redux/Api';

const TopHorizontal = ({ onPress }) => {
  const [filterList, setFilterList] = useState([]);
  const [type, setype] = useState({ filterName: 'All' }); // Set default selection to "All"

  useEffect(() => {
    getaFilters();
  }, []);

  const getaFilters = async () => {
    try {
      const endPoint = 'getHomeFilterLists';
      const response = await Api.getRequest(endPoint);
      setFilterList(response.data);
    } catch (error) {
      console.log('Error fetching filters', error);
    }
  };

  return (
    <FlatList
      contentContainerStyle={styles.menuContainer}
      data={[
        {
          isIcon: true,
          icon: require('../../assets/icon/Frame14.png'),
        },
        { isIcon: false, filterName: 'All', title: 'All' }, // Add "All" filter
       
        ...filterList,
      ]}
      horizontal
      renderItem={({ item }) => (
        <TouchableOpacity
          onPress={() => {
            onPress(item.filterName === 'All' ? null : item); // Pass null for "All" to show all items
            setype(item); // Update selected filter
          }}
          style={[
            styles.menuItem,
            {
              paddingHorizontal: !item.isIcon ? wp(5) : wp(2.5),
              borderRadius: item.isIcon ? 10 : 25,
              height: hp(4.6),
              borderColor:
                item.filterName === type.filterName ? '#000' : '#E6E6E6',
            },
          ]}
        >
          {item.isIcon ? (
            <Image source={item.icon} />
          ) : (
            <Text style={styles.menuText}>{item.filterName}</Text>
          )}
        </TouchableOpacity>
      )}
    />
  );
};

export default TopHorizontal;
