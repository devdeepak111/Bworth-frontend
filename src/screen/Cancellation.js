
// import React, { useState } from 'react';
// import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, Alert } from 'react-native';
// import ModalSelector from 'react-native-modal-selector';
// import DashBordHeader from '../components/DashBordHeader';

// const CancellationScreen = ({ navigation }) => {
//   const [selectedOption, setSelectedOption] = useState('Return');
//   const [selectedReason, setSelectedReason] = useState('');
//   const [otherReason, setOtherReason] = useState('');
//   const [comments, setComments] = useState('');
//   const [refundMode, setRefundMode] = useState('');

//   const optionData = [
//     { key: 0, label: 'Return' },
//     { key: 1, label: 'Cancel' },
//     { key: 2, label: 'Buy Back' },
//   ];

//   const returnReasons = [
//     { key: 0, label: 'Received wrong item' },
//     { key: 1, label: 'Item defective' },
//     { key: 2, label: 'Changed my mind' },
//     { key: 3, label: 'Other' },
//   ];

//   const cancelReasons = [
//     { key: 0, label: 'Ordered by mistake' },
//     { key: 1, label: 'Found a better deal' },
//     { key: 2, label: 'No longer needed' },
//     { key: 3, label: 'Other' },
//   ];

//   const refundOptions = [
//     { key: 0, label: 'Refund to bank account' },
//     { key: 1, label: 'Refund to wallet' },
//     { key: 2, label: 'Refund to credit card' },
//   ];

//   const handleOptionChange = (option) => {
//     setSelectedOption(option.label);
//     setSelectedReason(''); 
//     setOtherReason('');    
//     setRefundMode('');     
//     setComments('');
//   };

//   const handleReasonChange = (reason) => {
//     setSelectedReason(reason.label);
//     setOtherReason('');    
//   };

//   const handleSubmit = async () => {
//     const reasonMessage = selectedReason === 'Other' ? otherReason : selectedReason;

//     const requestBody = {
//       loginId: 36,
//       orderId: "BW1234",
//       cancelAction: selectedOption === 'Cancel' ? 'CANCEL' : 'RETURN',
//       cancelReason: reasonMessage,
//       cancelComment: comments,
//     };

//     try {
//       const response = await fetch('https://bworth.co.in/api/bworth/addCancelOrder', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(requestBody),
//       });

//       if (response.ok) {
//         Alert.alert('Success', 'Your request has been submitted successfully.');
//       } else {
//         Alert.alert('Error', 'Failed to submit your request. Please try again.');
//       }
//     } catch (error) {
//       Alert.alert('Error', 'An error occurred. Please check your connection and try again.');
//     }
//   };

//   return (
//     <ScrollView style={styles.container}>
//       <DashBordHeader />
//       <Text style={styles.title}>Select Action</Text>
//       <ModalSelector
//         data={optionData}
//         initValue={selectedOption}
//         onChange={(option) => handleOptionChange(option)}
//         style={styles.selector}
//         initValueTextStyle={styles.initValueText}
//         selectStyle={styles.modalSelectStyle}
//       />

//       <Text style={styles.title}>Select Reason</Text>
//       <ModalSelector
//         data={selectedOption === 'Cancel' ? cancelReasons : returnReasons}
//         initValue="Choose a reason"
//         onChange={(reason) => handleReasonChange(reason)}
//         style={styles.selector}
//         initValueTextStyle={styles.initValueText}
//         selectStyle={styles.modalSelectStyle}
//       />

//       {selectedReason === 'Other' && (
//         <TextInput
//           style={styles.input}
//           placeholder="Please specify other reason"
//           value={otherReason}
//           onChangeText={setOtherReason}
//         />
//       )}

//       <Text style={styles.title}>Additional Comments</Text>
//       <TextInput
//         style={styles.input}
//         placeholder="Add any comments"
//         value={comments}
//         onChangeText={setComments}
//       />

//       <TouchableOpacity style={styles.button} onPress={handleSubmit}>
//         <Text style={styles.buttonText}>Confirm {selectedOption}</Text>
//       </TouchableOpacity>
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 20,
//     backgroundColor: '#f9f9f9',
//   },
//   selector: {
//     marginBottom: 20,
//     borderColor: '#ccc',
//     borderWidth: 1,
//     borderRadius: 8,
//     backgroundColor: '#fff',
//   },
//   modalSelectStyle: {
//     padding: 15,
//     backgroundColor: '#f0f0f0',
//     borderColor: '#007bff',
//     borderRadius: 8,
//   },
//   initValueText: {
//     color: '#000',
//   },
//   title: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 10,
//     color: '#333',
//   },
//   input: {
//     borderColor: '#ccc',
//     color:'black',
//     borderWidth: 1,
//     borderRadius: 8,
//     padding: 15,
//     backgroundColor: '#fff',
//     marginBottom: 20,
//   },
//   button: {
//     backgroundColor: '#007bff',
//     padding: 15,
//     borderRadius: 8,
//     alignItems: 'center',
//     marginTop: 20,
//   },
//   buttonText: {
//     color: '#fff',
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
// });

// export default CancellationScreen;
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, Alert } from 'react-native';
import ModalSelector from 'react-native-modal-selector';
import DashBordHeader from '../components/DashBordHeader';

const CancellationScreen = ({ navigation }) => {
  const [selectedOption, setSelectedOption] = useState('Return');
  const [selectedReason, setSelectedReason] = useState('');
  const [otherReason, setOtherReason] = useState('');
  const [comments, setComments] = useState('');
  const [refundMode, setRefundMode] = useState('');

  const optionData = [
    { key: 0, label: 'Return' },
    { key: 1, label: 'Cancel' },
    { key: 2, label: 'Buy Back' },
  ];

  const returnReasons = [
    { key: 0, label: 'Received wrong item' },
    { key: 1, label: 'Item defective' },
    { key: 2, label: 'Changed my mind' },
    { key: 3, label: 'Other' },
  ];

  const cancelReasons = [
    { key: 0, label: 'Ordered by mistake' },
    { key: 1, label: 'Found a better deal' },
    { key: 2, label: 'No longer needed' },
    { key: 3, label: 'Other' },
  ];

  const buyBackReasons = [
    { key: 0, label: 'Other' },
    { key: 1, label: 'Old item buy back offer' },
    { key: 2, label: 'Upgrade to new model' },
  ];

  const refundOptions = [
    { key: 0, label: 'Refund to bank account' },
    { key: 1, label: 'Refund to wallet' },
    { key: 2, label: 'Refund to credit card' },
  ];

  const handleOptionChange = (option) => {
    setSelectedOption(option.label);
    setSelectedReason(''); 
    setOtherReason('');    
    setRefundMode('');     
    setComments('');
  };

  const handleReasonChange = (reason) => {
    setSelectedReason(reason.label);
    setOtherReason('');    
  };

  const handleSubmit = async () => {
    const reasonMessage = selectedReason === 'Other' ? otherReason : selectedReason;

    const requestBody = {
      loginId: 36,
      orderId: "BW1234",
      cancelAction: selectedOption.toUpperCase(),
      cancelReason: reasonMessage,
      cancelComment: comments,
    };

    try {
      const response = await fetch('https://bworth.co.in/api/bworth/addCancelOrder', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      });

      if (response.ok) {
        Alert.alert('Success', 'Your request has been submitted successfully.');
      } else {
        Alert.alert('Error', 'Failed to submit your request. Please try again.');
      }
    } catch (error) {
      Alert.alert('Error', 'An error occurred. Please check your connection and try again.');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <DashBordHeader />
      <Text style={styles.title}>Select Action</Text>
      <ModalSelector
        data={optionData}
        initValue={selectedOption}
        onChange={(option) => handleOptionChange(option)}
        style={styles.selector}
        initValueTextStyle={styles.initValueText}
        selectStyle={styles.modalSelectStyle}
      />

      <Text style={styles.title}>Select Reason</Text>
      <ModalSelector
        data={
          selectedOption === 'Cancel' ? cancelReasons 
          : selectedOption === 'Return' ? returnReasons 
          : buyBackReasons
        }
        initValue="Choose a reason"
        onChange={(reason) => handleReasonChange(reason)}
        style={styles.selector}
        initValueTextStyle={styles.initValueText}
        selectStyle={styles.modalSelectStyle}
      />

      {selectedReason === 'Other' && (
        <TextInput
          style={styles.input}
          placeholder="Please specify other reason"
          value={otherReason}
          onChangeText={setOtherReason}
        />
      )}

      <Text style={styles.title}>Additional Comments</Text>
      <TextInput
        style={styles.input}
        placeholder="Add any comments"
        value={comments}
        onChangeText={setComments}
      />

      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Confirm {selectedOption}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f9f9f9',
  },
  selector: {
    marginBottom: 20,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  modalSelectStyle: {
    padding: 15,
    backgroundColor: '#f0f0f0',
    borderColor: '#007bff',
    borderRadius: 8,
  },
  initValueText: {
    color: '#000',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  input: {
    borderColor: '#ccc',
    color:'black',
    borderWidth: 1,
    borderRadius: 8,
    padding: 15,
    backgroundColor: '#fff',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#007bff',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default CancellationScreen;
