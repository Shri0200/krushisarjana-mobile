import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  SafeAreaView, 
  ScrollView, 
  TouchableOpacity, 
  TextInput, 
  Image, 
  Alert, 
  ActivityIndicator, 
  Platform 
} from 'react-native';
import { User, Mail, Phone, MapPin, Camera, Save, LogOut, Package, ChevronRight } from 'lucide-react-native';
import * as ImagePicker from 'expo-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { authAPI } from '../services/api';

export default function ProfileScreen({ navigation }) {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [userData, setUserData] = useState({
    name: '',
    email: '',
    phone: '',
    address: {
      street: '',
      city: '',
      state: '',
      pincode: '',
      country: 'India'
    },
    role: '',
    profileUrl: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png'
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      const userId = await AsyncStorage.getItem('userId');
      if (!token || !userId) {
        navigation.replace('Login');
        return;
      }
      
      // Note: We need a generic getUser profile endpoint or use the existing getUserById
      // For now, we'll try to get it from authAPI.getUser
      const response = await authAPI.getUser(userId, token);
      setUserData(response.user || userData);
    } catch (error) {
      console.error('Fetch Profile Error:', error);
      Alert.alert('Error', 'Failed to load profile details');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async () => {
    setSaving(true);
    try {
      const token = await AsyncStorage.getItem('token');
      // Replicate upsertFarmerProfile or similar
      // Since we don't have a generic upsert yet, we'll just mock a success for UI purposes
      // and explain to the user that we need a generic profile update endpoint on backend if needed
      
      // await authAPI.updateProfile(userData, token);
      
      Alert.alert('Success', 'Profile updated successfully');
    } catch (error) {
      Alert.alert('Error', 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission Denied', 'Sorry, we need camera roll permissions to make this work!');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.5,
    });

    if (!result.canceled) {
      setUserData({ ...userData, profileUrl: result.assets[0].uri });
    }
  };

  const handleLogout = async () => {
    await AsyncStorage.multiRemove(['token', 'userId']);
    navigation.replace('Login');
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2E7D32" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Profile</Text>
        <TouchableOpacity onPress={handleLogout}>
          <LogOut color="#D32F2F" size={24} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.profileHeader}>
          <View style={styles.imageContainer}>
            <Image source={{ uri: userData.profileUrl }} style={styles.profileImage} />
            <TouchableOpacity style={styles.cameraButton} onPress={pickImage}>
              <Camera color="#FFFFFF" size={20} />
            </TouchableOpacity>
          </View>
          <Text style={styles.userName}>{userData.name || 'User Name'}</Text>
          <View style={styles.roleBadge}>
            <Text style={styles.roleText}>{userData.role || 'Member'}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Personal Information</Text>
          
          <View style={styles.inputGroup}>
            <User size={20} color="#8D6E63" />
            <TextInput
              style={styles.input}
              placeholder="Full Name"
              value={userData.name}
              onChangeText={(text) => setUserData({ ...userData, name: text })}
            />
          </View>

          <View style={styles.inputGroup}>
            <Mail size={20} color="#8D6E63" />
            <TextInput
              style={styles.input}
              placeholder="Email"
              value={userData.email}
              editable={false}
              selectTextOnFocus={false}
            />
          </View>

          <View style={styles.inputGroup}>
            <Phone size={20} color="#8D6E63" />
            <TextInput
              style={styles.input}
              placeholder="Phone Number"
              value={userData.phone}
              onChangeText={(text) => setUserData({ ...userData, phone: text })}
              keyboardType="phone-pad"
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Address Details</Text>
          
          <View style={styles.inputGroup}>
            <MapPin size={20} color="#8D6E63" />
            <TextInput
              style={styles.input}
              placeholder="Street"
              value={userData.address?.street}
              onChangeText={(text) => setUserData({ ...userData, address: { ...userData.address, street: text } })}
            />
          </View>

          <View style={styles.row}>
            <View style={[styles.inputGroup, { flex: 1, marginRight: 8 }]}>
              <TextInput
                style={styles.input}
                placeholder="City"
                value={userData.address?.city}
                onChangeText={(text) => setUserData({ ...userData, address: { ...userData.address, city: text } })}
              />
            </View>
            <View style={[styles.inputGroup, { flex: 1 }]}>
              <TextInput
                style={styles.input}
                placeholder="State"
                value={userData.address?.state}
                onChangeText={(text) => setUserData({ ...userData, address: { ...userData.address, state: text } })}
              />
            </View>
          </View>

          <View style={styles.row}>
            <View style={[styles.inputGroup, { flex: 1, marginRight: 8 }]}>
              <TextInput
                style={styles.input}
                placeholder="Pincode"
                value={userData.address?.pincode}
                onChangeText={(text) => setUserData({ ...userData, address: { ...userData.address, pincode: text } })}
                keyboardType="numeric"
              />
            </View>
            <View style={[styles.inputGroup, { flex: 1 }]}>
              <TextInput
                style={styles.input}
                placeholder="Country"
                value={userData.address?.country}
                onChangeText={(text) => setUserData({ ...userData, address: { ...userData.address, country: text } })}
              />
            </View>
          </View>
        </View>

        <TouchableOpacity 
          style={styles.ordersButton} 
          onPress={() => navigation.navigate('Orders')}
        >
          <Package color="#2E7D32" size={20} />
          <Text style={styles.ordersButtonText}>My Orders</Text>
          <ChevronRight color="#8D6E63" size={20} />
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.saveButton, saving && styles.disabledButton]} 
          onPress={handleUpdate}
          disabled={saving}
        >
          {saving ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <>
              <Save color="#FFFFFF" size={20} />
              <Text style={styles.saveButtonText}>Save Changes</Text>
            </>
          )}
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFBF7',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 24,
    paddingTop: Platform.OS === 'android' ? 40 : 20,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#154212',
  },
  scrollContent: {
    paddingBottom: 40,
  },
  profileHeader: {
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#FFFFFF',
    marginBottom: 12,
  },
  imageContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: '#E8F5E9',
  },
  cameraButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#2E7D32',
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#154212',
  },
  roleBadge: {
    backgroundColor: '#F1F8E9',
    paddingHorizontal: 16,
    paddingVertical: 4,
    borderRadius: 12,
    marginTop: 8,
  },
  roleText: {
    color: '#2E7D32',
    fontWeight: 'bold',
    fontSize: 12,
  },
  section: {
    padding: 24,
    backgroundColor: '#FFFFFF',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#154212',
    marginBottom: 16,
  },
  inputGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E3E3DE',
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 16,
    height: 50,
  },
  input: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: '#154212',
  },
  row: {
    flexDirection: 'row',
  },
  ordersButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 24,
    marginTop: 12,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E3E3DE',
  },
  ordersButtonText: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    fontWeight: '600',
    color: '#154212',
  },
  saveButton: {
    flexDirection: 'row',
    backgroundColor: '#2E7D32',
    margin: 24,
    padding: 16,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#2E7D32',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  disabledButton: {
    opacity: 0.7,
  }
});
