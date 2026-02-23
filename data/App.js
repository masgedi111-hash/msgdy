import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, TextInput, StatusBar, useColorScheme } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import * as Location from 'expo-location';
import { mosquesData } from './mosquesData';
import MosqueDetailsScreen from '../screens/MosqueDetailsScreen';
import ProfileScreen from '../screens/ProfileScreen';
import { Ionicons } from '@expo/vector-icons';
import { sortByDistance, formatDistance, calculateDistance } from '../utils/helpers';

const Stack = createStackNavigator();

export default function App() {
  const [region, setRegion] = useState({
    latitude: 24.7136,
    longitude: 46.6753,
    latitudeDelta: 0.1,
    longitudeDelta: 0.1,
  });
  const [selectedMosque, setSelectedMosque] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('الكل');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [userLocation, setUserLocation] = useState(null);

  const colorScheme = useColorScheme();
  const isDark = isDarkMode || (colorScheme === 'dark' && !isDarkMode);

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        return;
      }
      let location = await Location.getCurrentPositionAsync({});
      setUserLocation({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });
      setRegion({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        latitudeDelta: 0.05,
        longitudeDelta: 0.05,
      });
    })();
  }, []);

  const filteredMosques = mosquesData.filter(mosque => {
    const matchesSearch = 
      mosque.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mosque.neighborhood.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter = 
      filterType === 'الكل' || 
      (filterType === 'جامع' && mosque.type === 'جامع') ||
      (filterType === 'مسجد' && mosque.type === 'مسجد');
    
    return matchesSearch && matchesFilter;
  });

  const findNearestMosque = () => {
    if (!userLocation) {
      alert('يرجى تفعيل الموقع أولاً');
      return;
    }
    const sorted = sortByDistance(filteredMosques, userLocation);
    if (sorted.length > 0) {
      const nearest = sorted[0];
      setSelectedMosque(nearest);
      setRegion({
        latitude: nearest.latitude,
        longitude: nearest.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      });
    }
  };

  const getMarkerColor = (type) => {
    return type === 'جامع' ? '#4A90E2' : '#2ECC71';
  };

  const styles = getStyles(isDark);

  return (
    <NavigationContainer>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Map">
          {({ navigation }) => (
            <View style={styles.container}>
              <MapView
                provider={PROVIDER_GOOGLE}
                style={styles.map}
                region={region}
                onRegionChangeComplete={setRegion}
                mapType={isDark ? 'standard' : 'standard'}
                customMapStyle={isDark ? darkMapStyle : []}
              >
                {filteredMosques.map((mosque) => {
                  const mosqueWithDistance = userLocation ? {
                    ...mosque,
                    distance: calculateDistance(
                      userLocation.latitude,
                      userLocation.longitude,
                      mosque.latitude,
                      mosque.longitude
                    )
                  } : mosque;
                  
                  return (
                    <Marker
                      key={mosque.id}
                      coordinate={{
                        latitude: mosque.latitude,
                        longitude: mosque.longitude,
                      }}
                      pinColor={getMarkerColor(mosque.type)}
                      onPress={() => setSelectedMosque(mosqueWithDistance)}
                    />
                  );
                })}
                {userLocation && (
                  <Marker
                    coordinate={userLocation}
                    pinColor="#FF6B6B"
                    title="موقعك الحالي"
                  />
                )}
              </MapView>

              {/* شريط البحث */}
              <View style={styles.searchContainer}>
                <TextInput
                  style={styles.searchInput}
                  placeholder="ابحث عن مسجد أو جامع أو حي..."
                  placeholderTextColor={isDark ? '#999' : '#666'}
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                />
                {searchQuery.length > 0 && (
                  <TouchableOpacity
                    style={styles.clearButton}
                    onPress={() => setSearchQuery('')}
                  >
                    <Ionicons name="close-circle" size={24} color={isDark ? '#999' : '#666'} />
                  </TouchableOpacity>
                )}
              </View>

              {/* أزرار الفلترة */}
              <View style={styles.filterContainer}>
                <TouchableOpacity
                  style={[styles.filterButton, filterType === 'الكل' && styles.filterButtonActive]}
                  onPress={() => setFilterType('الكل')}
                >
                  <Text style={[styles.filterText, filterType === 'الكل' && styles.filterTextActive]}>
                    الكل
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.filterButton, filterType === 'جامع' && styles.filterButtonActive]}
                  onPress={() => setFilterType('جامع')}
                >
                  <Text style={[styles.filterText, filterType === 'جامع' && styles.filterTextActive]}>
                    جامع
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.filterButton, filterType === 'مسجد' && styles.filterButtonActive]}
                  onPress={() => setFilterType('مسجد')}
                >
                  <Text style={[styles.filterText, filterType === 'مسجد' && styles.filterTextActive]}>
                    مسجد
                  </Text>
                </TouchableOpacity>
              </View>

              {/* زر الوضع الليلي */}
              <TouchableOpacity
                style={styles.themeButton}
                onPress={() => setIsDarkMode(!isDarkMode)}
              >
                <Ionicons 
                  name={isDark ? 'sunny' : 'moon'} 
                  size={24} 
                  color={isDark ? '#FFD700' : '#2C3E50'} 
                />
              </TouchableOpacity>

              {/* زر الحساب */}
              <TouchableOpacity
                style={styles.profileButton}
                onPress={() => navigation.navigate('Profile')}
              >
                <Ionicons name="person-circle" size={40} color={isDark ? '#FFF' : '#2C3E50'} />
              </TouchableOpacity>

              {/* زر أقرب مسجد */}
              <TouchableOpacity
                style={styles.nearestButton}
                onPress={findNearestMosque}
              >
                <Ionicons name="locate" size={24} color="#FFF" />
                <Text style={styles.nearestButtonText}>أقرب مسجد</Text>
              </TouchableOpacity>

              {/* بطاقة تفاصيل المسجد */}
              {selectedMosque && (
                <View style={styles.detailsCard}>
                  <TouchableOpacity
                    style={styles.closeButton}
                    onPress={() => setSelectedMosque(null)}
                  >
                    <Ionicons name="close" size={24} color={isDark ? '#FFF' : '#000'} />
                  </TouchableOpacity>
                  <Text style={styles.detailsTitle}>{selectedMosque.name}</Text>
                  <Text style={styles.detailsNeighborhood}>{selectedMosque.neighborhood}</Text>
                  <Text style={styles.detailsType}>{selectedMosque.type}</Text>
                  {userLocation && selectedMosque.distance && (
                    <Text style={styles.detailsDistance}>
                      المسافة: {formatDistance(selectedMosque.distance)}
                    </Text>
                  )}
                  <TouchableOpacity
                    style={styles.viewDetailsButton}
                    onPress={() => {
                      navigation.navigate('MosqueDetails', { mosque: selectedMosque });
                      setSelectedMosque(null);
                    }}
                  >
                    <Text style={styles.viewDetailsText}>عرض التفاصيل</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          )}
        </Stack.Screen>
        <Stack.Screen 
          name="MosqueDetails" 
          component={MosqueDetailsScreen}
          options={{ 
            headerShown: true,
            title: 'تفاصيل المسجد',
            headerStyle: { backgroundColor: '#2ECC71' },
            headerTintColor: '#FFF',
            headerTitleStyle: { fontWeight: 'bold' }
          }}
        />
        <Stack.Screen 
          name="Profile" 
          component={ProfileScreen}
          options={{ 
            headerShown: true,
            title: 'الحساب',
            headerStyle: { backgroundColor: '#4A90E2' },
            headerTintColor: '#FFF',
            headerTitleStyle: { fontWeight: 'bold' }
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const darkMapStyle = [
  {
    elementType: 'geometry',
    stylers: [{ color: '#242f3e' }],
  },
  {
    elementType: 'labels.text.stroke',
    stylers: [{ color: '#242f3e' }],
  },
  {
    elementType: 'labels.text.fill',
    stylers: [{ color: '#746855' }],
  },
];

const getStyles = (isDark) => StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  searchContainer: {
    position: 'absolute',
    top: 50,
    left: 60,
    right: 60,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: isDark ? '#2C2C2C' : '#FFF',
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: isDark ? '#FFF' : '#000',
    textAlign: 'right',
  },
  clearButton: {
    marginLeft: 10,
  },
  filterContainer: {
    position: 'absolute',
    top: 110,
    left: 60,
    flexDirection: 'row',
    gap: 10,
  },
  filterButton: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: isDark ? '#3C3C3C' : '#F0F0F0',
    borderWidth: 1,
    borderColor: isDark ? '#555' : '#DDD',
  },
  filterButtonActive: {
    backgroundColor: isDark ? '#4A90E2' : '#2ECC71',
    borderColor: isDark ? '#4A90E2' : '#2ECC71',
  },
  filterText: {
    fontSize: 14,
    color: isDark ? '#CCC' : '#666',
    fontWeight: '500',
  },
  filterTextActive: {
    color: '#FFF',
    fontWeight: 'bold',
  },
  themeButton: {
    position: 'absolute',
    top: 50,
    left: 10,
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: isDark ? '#3C3C3C' : '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  profileButton: {
    position: 'absolute',
    top: 50,
    right: 10,
    width: 45,
    height: 45,
    borderRadius: 22.5,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: isDark ? '#3C3C3C' : '#FFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  nearestButton: {
    position: 'absolute',
    bottom: 200,
    right: 20,
    left: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E74C3C',
    paddingVertical: 15,
    borderRadius: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    gap: 10,
  },
  nearestButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  detailsCard: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: isDark ? '#2C2C2C' : '#FFF',
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  closeButton: {
    position: 'absolute',
    top: 10,
    left: 10,
    padding: 5,
  },
  detailsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: isDark ? '#FFF' : '#000',
    marginBottom: 5,
    textAlign: 'right',
  },
  detailsNeighborhood: {
    fontSize: 16,
    color: isDark ? '#CCC' : '#666',
    marginBottom: 5,
    textAlign: 'right',
  },
  detailsType: {
    fontSize: 14,
    color: isDark ? '#999' : '#999',
    marginBottom: 5,
    textAlign: 'right',
  },
  detailsDistance: {
    fontSize: 14,
    color: isDark ? '#4A90E2' : '#4A90E2',
    marginBottom: 15,
    textAlign: 'right',
    fontWeight: '600',
  },
  viewDetailsButton: {
    backgroundColor: '#2ECC71',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  viewDetailsText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

