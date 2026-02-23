// دوال مساعدة للتطبيق

// حساب المسافة بين نقطتين (بالكيلومتر)
export const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // نصف قطر الأرض بالكيلومتر
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;
  return distance;
};

// ترتيب المساجد حسب القرب من الموقع الحالي
export const sortByDistance = (mosques, userLocation) => {
  if (!userLocation) return mosques;
  
  return mosques.map(mosque => ({
    ...mosque,
    distance: calculateDistance(
      userLocation.latitude,
      userLocation.longitude,
      mosque.latitude,
      mosque.longitude
    )
  })).sort((a, b) => a.distance - b.distance);
};

// تنسيق المسافة للعرض
export const formatDistance = (distance) => {
  if (distance < 1) {
    return `${Math.round(distance * 1000)} م`;
  }
  return `${distance.toFixed(1)} كم`;
};

