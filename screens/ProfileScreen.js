import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  useColorScheme,
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen({ navigation }) {
  const [userName] = useState('أحمد محمد');
  const [favoriteMosques] = useState([
    { id: 1, name: 'جامع الملك فهد', type: 'جامع' },
    { id: 4, name: 'مسجد العليا', type: 'مسجد' },
  ]);
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const styles = getStyles(isDark);

  return (
    <ScrollView style={styles.container}>
      {/* معلومات الحساب */}
      <View style={styles.profileHeader}>
        <View style={styles.avatarContainer}>
          <Ionicons name="person-circle" size={100} color={isDark ? '#4A90E2' : '#2ECC71'} />
        </View>
        <Text style={styles.userName}>{userName}</Text>
        <Text style={styles.userEmail}>user@example.com</Text>
      </View>

      {/* الجوامع والمساجد المفضلة */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>المفضلة</Text>
        {favoriteMosques.length > 0 ? (
          favoriteMosques.map((mosque) => (
            <TouchableOpacity
              key={mosque.id}
              style={styles.favoriteItem}
              onPress={() => {
                // يمكن إضافة التنقل لصفحة المسجد هنا
                navigation.goBack();
              }}
            >
              <View style={[styles.favoriteBadge, mosque.type === 'جامع' ? styles.jamiaBadge : styles.masjidBadge]}>
                <Text style={styles.favoriteBadgeText}>{mosque.type}</Text>
              </View>
              <Text style={styles.favoriteName}>{mosque.name}</Text>
              <Ionicons name="heart" size={24} color="#E74C3C" />
            </TouchableOpacity>
          ))
        ) : (
          <Text style={styles.emptyText}>لا توجد مساجد مفضلة</Text>
        )}
      </View>

      {/* الإعدادات */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>الإعدادات</Text>
        
        <TouchableOpacity style={styles.settingItem}>
          <Ionicons name="notifications" size={24} color={isDark ? '#4A90E2' : '#2ECC71'} />
          <Text style={styles.settingText}>الإشعارات</Text>
          <Ionicons name="chevron-forward" size={24} color={isDark ? '#999' : '#666'} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.settingItem}>
          <Ionicons name="language" size={24} color={isDark ? '#4A90E2' : '#2ECC71'} />
          <Text style={styles.settingText}>اللغة</Text>
          <Ionicons name="chevron-forward" size={24} color={isDark ? '#999' : '#666'} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.settingItem}>
          <Ionicons name="information-circle" size={24} color={isDark ? '#4A90E2' : '#2ECC71'} />
          <Text style={styles.settingText}>حول التطبيق</Text>
          <Ionicons name="chevron-forward" size={24} color={isDark ? '#999' : '#666'} />
        </TouchableOpacity>
      </View>

      {/* زر العودة */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="arrow-back" size={24} color="#FFF" />
        <Text style={styles.backButtonText}>العودة للخريطة</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const getStyles = (isDark) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: isDark ? '#1C1C1C' : '#F5F5F5',
  },
  profileHeader: {
    alignItems: 'center',
    paddingVertical: 30,
    backgroundColor: isDark ? '#2C2C2C' : '#FFF',
    marginBottom: 20,
  },
  avatarContainer: {
    marginBottom: 15,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: isDark ? '#FFF' : '#000',
    marginBottom: 5,
  },
  userEmail: {
    fontSize: 16,
    color: isDark ? '#CCC' : '#666',
  },
  section: {
    backgroundColor: isDark ? '#2C2C2C' : '#FFF',
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 15,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: isDark ? '#FFF' : '#000',
    marginBottom: 15,
    textAlign: 'right',
  },
  favoriteItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: isDark ? '#3C3C3C' : '#F0F0F0',
  },
  favoriteBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  jamiaBadge: {
    backgroundColor: '#4A90E2',
  },
  masjidBadge: {
    backgroundColor: '#2ECC71',
  },
  favoriteBadgeText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  favoriteName: {
    flex: 1,
    fontSize: 16,
    color: isDark ? '#FFF' : '#000',
    textAlign: 'right',
    marginRight: 10,
  },
  emptyText: {
    fontSize: 16,
    color: isDark ? '#999' : '#666',
    textAlign: 'center',
    paddingVertical: 20,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: isDark ? '#3C3C3C' : '#F0F0F0',
  },
  settingText: {
    flex: 1,
    fontSize: 16,
    color: isDark ? '#FFF' : '#000',
    textAlign: 'right',
    marginRight: 15,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#4A90E2',
    marginHorizontal: 20,
    marginBottom: 30,
    paddingVertical: 15,
    borderRadius: 12,
    gap: 10,
  },
  backButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

