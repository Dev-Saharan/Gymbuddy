import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, FlatList, Dimensions, TouchableOpacity, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../utils/api';

const { width, height } = Dimensions.get('window');

export default function DashboardScreen({ navigation }) {
  const [buddies, setBuddies] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('city'); // 'city' or 'gymName'
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const loadUser = async () => {
      const userData = await AsyncStorage.getItem('userData');
      if (userData) {
        const user = JSON.parse(userData);
        setCurrentUser(user);
        fetchBuddies(user.city, 'city');
      }
    };
    loadUser();
  }, []);

  const fetchBuddies = async (query, type) => {
    try {
      const params = type === 'city' ? { city: query } : { gymName: query };
      const res = await api.get('/users/search', { params });
      // Filter out the current user
      const filtered = currentUser ? res.data.filter(u => u._id !== currentUser.id) : res.data;
      setBuddies(filtered);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSearch = () => {
    fetchBuddies(searchQuery, filterType);
  };

  const handleLogout = async () => {
    await AsyncStorage.removeItem('userToken');
    await AsyncStorage.removeItem('userData');
    navigation.replace('Landing');
  };

  const renderBuddy = ({ item }) => (
    <BlurView intensity={60} tint="dark" style={styles.card}>
      <Image source={{ uri: item.avatarUrl || 'https://via.placeholder.com/150' }} style={styles.avatar} />
      <View style={styles.cardInfo}>
        <Text style={styles.cardName}>{item.name}</Text>
        <Text style={styles.cardDetail}>📍 {item.city}</Text>
        <Text style={styles.cardDetail}>🏋️ {item.gymName}</Text>
      </View>
      <TouchableOpacity style={styles.connectBtn}>
        <LinearGradient colors={['#00d4ff', '#7f00ff']} style={styles.connectGradient}>
          <Text style={styles.connectText}>Connect</Text>
        </LinearGradient>
      </TouchableOpacity>
    </BlurView>
  );

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#1c1c2b', '#2a1b38', '#1b2a38']} style={styles.background} />
      <View style={[styles.orb, { top: -50, right: -50, backgroundColor: '#ff007f' }]} />
      
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Find a Buddy</Text>
        <TouchableOpacity onPress={handleLogout}>
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.searchContainer}>
        <View style={styles.filterTabs}>
          <TouchableOpacity onPress={() => setFilterType('city')}>
            <Text style={[styles.tabText, filterType === 'city' && styles.activeTab]}>By City</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setFilterType('gymName')}>
            <Text style={[styles.tabText, filterType === 'gymName' && styles.activeTab]}>By Gym</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.searchBar}>
          <TextInput
            style={styles.searchInput}
            placeholder={`Search by ${filterType === 'city' ? 'City' : 'Gym'}...`}
            placeholderTextColor="#rgba(255,255,255,0.5)"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          <TouchableOpacity style={styles.searchBtn} onPress={handleSearch}>
            <Text style={styles.searchBtnText}>Search</Text>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={buddies}
        keyExtractor={item => item._id}
        renderItem={renderBuddy}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No gym buddies found. Try a different search!</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  background: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 },
  orb: { position: 'absolute', width: 200, height: 200, borderRadius: 100, opacity: 0.5, filter: 'blur(50px)' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 60, paddingHorizontal: 20, marginBottom: 20 },
  headerTitle: { fontSize: 28, fontWeight: 'bold', color: '#fff' },
  logoutText: { color: '#ff4d4d', fontSize: 16 },
  searchContainer: { paddingHorizontal: 20, marginBottom: 20 },
  filterTabs: { flexDirection: 'row', marginBottom: 15 },
  tabText: { color: '#rgba(255,255,255,0.5)', fontSize: 16, marginRight: 20, fontWeight: '600' },
  activeTab: { color: '#fff', borderBottomWidth: 2, borderBottomColor: '#00d4ff', paddingBottom: 5 },
  searchBar: { flexDirection: 'row', alignItems: 'center' },
  searchInput: { flex: 1, backgroundColor: 'rgba(255,255,255,0.1)', color: '#fff', borderRadius: 10, padding: 15, borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)' },
  searchBtn: { marginLeft: 10, backgroundColor: '#7f00ff', padding: 15, borderRadius: 10 },
  searchBtnText: { color: '#fff', fontWeight: 'bold' },
  listContainer: { paddingHorizontal: 20, paddingBottom: 50 },
  card: { flexDirection: 'row', alignItems: 'center', padding: 15, borderRadius: 15, marginBottom: 15, borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)', overflow: 'hidden' },
  avatar: { width: 60, height: 60, borderRadius: 30, marginRight: 15 },
  cardInfo: { flex: 1 },
  cardName: { color: '#fff', fontSize: 18, fontWeight: 'bold', marginBottom: 5 },
  cardDetail: { color: '#rgba(255,255,255,0.7)', fontSize: 14, marginBottom: 2 },
  connectBtn: { borderRadius: 20, overflow: 'hidden' },
  connectGradient: { paddingVertical: 8, paddingHorizontal: 15 },
  connectText: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
  emptyText: { color: '#rgba(255,255,255,0.5)', textAlign: 'center', marginTop: 50, fontSize: 16 },
});
