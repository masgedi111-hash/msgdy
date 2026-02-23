# كيفية الحصول على رابط التطبيق

## الطريقة 1: رابط Expo Go (للجوال)

بعد تشغيل `npm start`، ستحصل على:

1. **QR Code** - امسحه باستخدام تطبيق Expo Go على جوالك
2. **رابط Expo Go** - سيظهر في Terminal مثل:
   ```
   exp://192.168.1.100:8081
   ```

## الطريقة 2: رابط الويب

لتشغيل التطبيق على الويب:

```bash
npm run web
```

أو

```bash
expo start --web
```

بعد التشغيل، ستحصل على رابط مثل:
```
http://localhost:19006
```

## الطريقة 3: نشر التطبيق على Expo (رابط دائم)

1. سجل حساب على [expo.dev](https://expo.dev)
2. قم بتثبيت Expo CLI:
   ```bash
   npm install -g expo-cli
   ```
3. سجل الدخول:
   ```bash
   expo login
   ```
4. انشر التطبيق:
   ```bash
   expo publish
   ```

بعد النشر، ستحصل على رابط دائم مثل:
```
https://expo.dev/@your-username/riyadh-mosques-map
```

## ملاحظة مهمة

⚠️ **الخرائط على الويب**: `react-native-maps` قد لا يعمل بشكل كامل على الويب. للتطبيق الكامل، استخدم Expo Go على الجوال.

## الحصول على الرابط الآن

لتشغيل التطبيق والحصول على الرابط:

```bash
npm start
```

ثم اضغط:
- `w` للويب
- `a` لـ Android
- `i` لـ iOS

