
import React, { useState, useEffect } from 'react';
import {
  Text,
  View,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

import storage from '../utils/storageService';
import styles from '../utils/Styles'; // Assuming styles.js file exists with your base styles
import Header from '../../components/Header'; // Assuming Header component exists

export default TokenTransaction = ({ navigation }) => {
  const [tokens, setTokens] = useState([]);

  useEffect(() => {
    const fetchTokens = async () => {
      const user_id = await storage.getItem(storage.use_id);
      console.log("--T", user_id);
      try {
        // Fetch Drop Tokens
        const dropResponse = await fetch(`https://bworth.co.in/api/bworth/getDropTokens?loginId=${user_id}`);
        const dropData = await dropResponse.json();

        const pickupResponse = await fetch(`https://bworth.co.in/api/bworth/getPickupTokens?loginId=${user_id}`);
        const pickupData = await pickupResponse.json();

        // Convert dropData and pickupData to arrays if they are objects
        const dropTokens = Array.isArray(dropData.data) ? dropData.data : [dropData.data];
        const pickupTokens = Array.isArray(pickupData.data) ? pickupData.data : [pickupData.data];

        // Filter out any empty data arrays
        const combinedTokens = [
          ...dropTokens.length > 0 ? dropTokens.map(item => ({ ...item, type: 'DROP' })) : [],
          ...pickupTokens.length > 0 ? pickupTokens.map(item => ({ ...item, type: 'PICKUP' })) : [],
        ];

        setTokens(combinedTokens);
      } catch (error) {
        console.error('Error fetching token data:', error);
      }
    };

    fetchTokens();
  }, []);

  return (
    <View style={{ flex: 1 }}>
      <Header />
      <View style={{ flex: 1, backgroundColor: '#f8f9fa', alignItems: 'center' }}>
        <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 20, color: '#333' }}>
          Token Transaction
        </Text>
        
        {tokens.length === 0 ? (
          // Display "No token available" message if tokens list is empty
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text style={{ fontSize: 18, color: '#777' }}>No token available</Text>
          </View>
        ) : (
          <ScrollView contentContainerStyle={{ width: '100%' }}>
            {tokens.map((item, index) => (
              item.orderId ? ( // Conditionally render only if orderId is present
                <View
                  key={index}
                  style={{
                    borderColor: '#ddd',
                    borderWidth: 1,
                    borderRadius: 15,
                    width: '90%',
                    backgroundColor: 'white',
                    shadowColor: '#000',
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.25,
                    shadowRadius: 3.84,
                    elevation: 5,
                    marginBottom: 20,
                    padding: 15,
                  }}
                >
                  <TouchableOpacity
                    style={{
                      backgroundColor: '#fff',
                      alignItems: 'center',
                      marginBottom: 10,
                    }}
                  >
                    <Text style={{ color: '#000', fontSize: 16, marginTop: 5 }}>
                      {item.type} : {item.orderId}
                    </Text>
                  </TouchableOpacity>

                  <View style={{ marginTop: 10 }}>
                    {/* Additional details can go here */}
                  </View>
                </View>
              ) : null // Don't render if no orderId is present
            ))}
          </ScrollView>
        )}
      </View>
    </View>
  );
};
