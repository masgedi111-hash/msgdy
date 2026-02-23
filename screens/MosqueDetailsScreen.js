import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  useColorScheme,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function MosqueDetailsScreen({ route, navigation }) {
  const { mosque } = route.params;
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const styles = getStyles(isDark);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* صور المسجد */}
      <View style={styles.imageContainer}>
        <ScrollView
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={(event) => {
            const index = Math.round(event.nativeEvent.contentOffset.x / event.nativeEvent.layoutMeasurement.width);
            setCurrentImageIndex(index);
          }}
        >
          {mosque.images.map((image, index) => (
            <Image
              key={index}
              source={{ uri: image }}
              style={styles.image}
              resizeMode="cover"
            />
          ))}
        </ScrollView>
        <View style={styles.imageIndicator}>
          {mosque.images.map((_, index) => (
            <View
              key={index}
              style={[
                styles.indicatorDot,
                index === currentImageIndex && styles.indicatorDotActive,
              ]}
            />
          ))}
        </View>
      </View>

      {/* معلومات المسجد */}
      <View style={styles.infoContainer}>
        <View style={styles.header}>
          <View style={[styles.typeBadge, mosque.type === 'جامع' ? styles.jamiaBadge : styles.masjidBadge]}>
            <Text style={styles.typeText}>{mosque.type}</Text>
          </View>
          <Text style={styles.name}>{mosque.name}</Text>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionRow}>
            <Ionicons name="location" size={24} color={isDark ? '#4A90E2' : '#2ECC71'} />
            <Text style={styles.sectionLabel}>الحي:</Text>
            <Text style={styles.sectionValue}>{mosque.neighborhood}</Text>
          </View>
        </View>

        {/* المميزات */}
        <View style={styles.featuresContainer}>
          <Text style={styles.featuresTitle}>المميزات:</Text>

          <View style={styles.featureItem}>
            <Ionicons
              name={mosque.hasRestrooms ? 'checkmark-circle' : 'close-circle'}
              size={24}
              color={mosque.hasRestrooms ? '#2ECC71' : '#E74C3C'}
            />
            <Text style={styles.featureText}>
              {mosque.hasRestrooms ? 'يتوفر دورات مياه' : 'لا يتوفر دورات مياه'}
            </Text>
          </View>

          <View style={styles.featureItem}>
            <Ionicons
              name={mosque.hasWomenSection ? 'checkmark-circle' : 'close-circle'}
              size={24}
              color={mosque.hasWomenSection ? '#2ECC71' : '#E74C3C'}
            />
            <Text style={styles.featureText}>
              {mosque.hasWomenSection ? 'يوجد مصلى نسائي' : 'لا يوجد مصلى نسائي'}
            </Text>
          </View>

          <View style={styles.featureItem}>
            <Ionicons
              name={mosque.hasWomenRestrooms ? 'checkmark-circle' : 'close-circle'}
              size={24}
              color={mosque.hasWomenRestrooms ? '#2ECC71' : '#E74C3C'}
            />
            <Text style={styles.featureText}>
              {mosque.hasWomenRestrooms ? 'يوجد دورات مياه للنساء' : 'لا يوجد دورات مياه للنساء'}
            </Text>
          </View>
        </View>

        {/* زر العودة للخريطة */}
        <TouchableOpacity
          style={styles.mapButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="map" size={24} color="#FFF" />
          <Text style={styles.mapButtonText}>العودة للخريطة</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const getStyles = (isDark) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: isDark ? '#1C1C1C' : '#F5F5F5',
  },
  contentContainer: {
    paddingBottom: 20,
  },
  imageContainer: {
    height: 300,
    position: 'relative',
  },
  image: {
    width: 400,
    height: 300,
  },
  imageIndicator: {
    position: 'absolute',
    bottom: 10,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  indicatorDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
  },
  indicatorDotActive: {
    backgroundColor: '#FFF',
    width: 24,
  },
  infoContainer: {
    padding: 20,
  },
  header: {
    marginBottom: 20,
  },
  typeBadge: {
    alignSelf: 'flex-end',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginBottom: 10,
  },
  jamiaBadge: {
    backgroundColor: '#4A90E2',
  },
  masjidBadge: {
    backgroundColor: '#2ECC71',
  },
  typeText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    color: isDark ? '#FFF' : '#000',
    textAlign: 'right',
    marginBottom: 5,
  },
  section: {
    marginBottom: 20,
  },
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginBottom: 10,
  },
  sectionLabel: {
    fontSize: 18,
    fontWeight: '600',
    color: isDark ? '#CCC' : '#666',
    marginRight: 10,
  },
  sectionValue: {
    fontSize: 18,
    color: isDark ? '#FFF' : '#000',
    marginRight: 10,
  },
  featuresContainer: {
    backgroundColor: isDark ? '#2C2C2C' : '#FFF',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
  },
  featuresTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: isDark ? '#FFF' : '#000',
    marginBottom: 15,
    textAlign: 'right',
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginBottom: 15,
  },
  featureText: {
    fontSize: 16,
    color: isDark ? '#FFF' : '#000',
    marginRight: 10,
  },
  mapButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2ECC71',
    paddingVertical: 15,
    borderRadius: 12,
    gap: 10,
  },
  mapButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

