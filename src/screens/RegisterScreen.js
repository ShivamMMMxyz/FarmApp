import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { authAPI } from '../services/api';
import { storeToken, storeUserData } from '../utils/storage';

export default function RegisterScreen({ navigation, route }) {
  const role = route.params?.role || 'customer'; // Get role from navigation params
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    farmLocation: '',
    farmSize: '',
    address: {
      street: '',
      city: '',
      state: '',
      pincode: '',
    },
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (name, value) => {
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData({
        ...formData,
        [parent]: { ...formData[parent], [child]: value },
      });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleRegister = async () => {
    // Validation
    if (!formData.name || !formData.email || !formData.password || !formData.phone) {
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }

    if (role === 'farmer' && (!formData.farmLocation || !formData.farmSize)) {
      Alert.alert('Error', 'Please provide farm location and size');
      return;
    }

    if (formData.password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    try {
      const registerData = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        phone: formData.phone,
        role: role,
      };

      if (role === 'farmer') {
        registerData.farmLocation = formData.farmLocation;
        registerData.farmSize = formData.farmSize;
      } else {
        registerData.address = formData.address;
      }

      console.log('Attempting to register with data:', registerData);
      const response = await authAPI.register(registerData);
      console.log('Registration response:', response.data);

      if (response.data.success) {
        await storeToken(response.data.token);
        await storeUserData(response.data.user);
        Alert.alert('Success', 'Registration successful!');
        // Navigation will be handled by App.js based on user data
      }
    } catch (error) {
      console.error('Registration error:', error);
      console.error('Error response:', error.response?.data);
      console.error('Error message:', error.message);
      
      let errorMessage = 'Something went wrong';
      
      if (error.message === 'Network Error') {
        errorMessage = 'Cannot connect to server. Make sure the backend is running on http://localhost:5000';
      } else if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      Alert.alert('Registration Failed', errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>
            Register as {role === 'farmer' ? 'Farmer' : 'Customer'}
          </Text>
          <Text style={styles.subtitle}>Create your account</Text>
        </View>

        <View style={styles.form}>
          <TextInput
            style={styles.input}
            placeholder="Full Name *"
            value={formData.name}
            onChangeText={(text) => handleChange('name', text)}
          />

          <TextInput
            style={styles.input}
            placeholder="Email *"
            value={formData.email}
            onChangeText={(text) => handleChange('email', text)}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <TextInput
            style={styles.input}
            placeholder="Password *"
            value={formData.password}
            onChangeText={(text) => handleChange('password', text)}
            secureTextEntry
          />

          <TextInput
            style={styles.input}
            placeholder="Phone Number *"
            value={formData.phone}
            onChangeText={(text) => handleChange('phone', text)}
            keyboardType="phone-pad"
          />

          {role === 'farmer' ? (
            <>
              <TextInput
                style={styles.input}
                placeholder="Farm Location *"
                value={formData.farmLocation}
                onChangeText={(text) => handleChange('farmLocation', text)}
              />

              <TextInput
                style={styles.input}
                placeholder="Farm Size (e.g., 5 acres) *"
                value={formData.farmSize}
                onChangeText={(text) => handleChange('farmSize', text)}
              />
            </>
          ) : (
            <>
              <Text style={styles.sectionTitle}>Address (Optional)</Text>
              <TextInput
                style={styles.input}
                placeholder="Street"
                value={formData.address.street}
                onChangeText={(text) => handleChange('address.street', text)}
              />

              <TextInput
                style={styles.input}
                placeholder="City"
                value={formData.address.city}
                onChangeText={(text) => handleChange('address.city', text)}
              />

              <TextInput
                style={styles.input}
                placeholder="State"
                value={formData.address.state}
                onChangeText={(text) => handleChange('address.state', text)}
              />

              <TextInput
                style={styles.input}
                placeholder="Pincode"
                value={formData.address.pincode}
                onChangeText={(text) => handleChange('address.pincode', text)}
                keyboardType="number-pad"
              />
            </>
          )}

          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={handleRegister}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Register</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate('Login')}
            style={styles.linkContainer}
          >
            <Text style={styles.linkText}>
              Already have an account? <Text style={styles.link}>Login</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    flexGrow: 1,
    padding: 20,
  },
  header: {
    marginTop: 40,
    marginBottom: 30,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2e7d32',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  form: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginTop: 10,
    marginBottom: 10,
  },
  input: {
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    padding: 15,
    marginBottom: 15,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  button: {
    backgroundColor: '#2e7d32',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  linkContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
  linkText: {
    fontSize: 14,
    color: '#666',
  },
  link: {
    color: '#2e7d32',
    fontWeight: 'bold',
  },
});
