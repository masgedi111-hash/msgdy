# تثبيت Node.js و EAS CLI

## الخطوة 1: تثبيت Node.js

### للويندوز:
1. اذهب إلى [nodejs.org](https://nodejs.org/)
2. حمّل النسخة LTS (الموصى بها)
3. شغّل المثبت واتبع التعليمات
4. أعد تشغيل Terminal بعد التثبيت

### التحقق من التثبيت:
بعد تثبيت Node.js، افتح Terminal جديد واكتب:
```bash
node --version
npm --version
```

يجب أن ترى أرقام الإصدارات.

## الخطوة 2: تثبيت EAS CLI

بعد تثبيت Node.js، شغّل:
```bash
npm install --global eas-cli
```

## الخطوة 3: تهيئة المشروع مع EAS

بعد تثبيت EAS CLI، شغّل:
```bash
eas init --id fa4bd819-7247-444b-81b6-035cf95d4e41
```

## ملاحظات:
- تأكد من إعادة تشغيل Terminal بعد تثبيت Node.js
- قد تحتاج إلى صلاحيات المدير (Run as Administrator) لتثبيت الحزم بشكل عام

