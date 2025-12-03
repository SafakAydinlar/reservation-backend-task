Event Reservation System (Node.js + Express + MySQL)

Bu proje; kullanıcıların etkinliklere rezervasyon oluşturabildiği, rezervasyonların önce HOLD durumunda tutulduğu, sonra CONFIRM ile kesinleştirildiği modern bir etkinlik rezervasyon sistemi backend uygulamasıdır.

Proje aynı zamanda eşzamanlı rezervasyon taleplerini güvenle yönetmek, veri tutarlılığını korumak ve transaction / row-level locking gibi ileri seviye backend konularını başarıyla uygulamak için tasarlanmıştır.

KURULUM İÇİN:npm install express mysql2 dotenv jsonwebtoken bcrypt

ÖZELLİKLER:

Kullanıcı İşlemleri:
JWT ile kullanıcı doğrulama yapılır
Her kullanıcı etkinliklerini listeleyebilir
HOLD → CONFIRM rezervasyon akışını başlatabilir

Etkinlik Yönetimi:
Etkinlik oluşturma
Kapasite ve remaining_capacity yönetimi
Kullanıcıya özel etkinlik listesi
Tekil etkinlik görüntüleme 

Rezervasyon Sistemi:
HOLD → CONFIRM (Rezervasyon Akışı)
Kullanıcı bir etkinlik için rezervasyon oluşturduğunda sistem:
Rezervasyonu HOLD durumunda oluşturur
remaining_capacity anında 1 azaltılır
HOLD süresi 5 dakika olarak belirlenir
Bu süre içinde onaylanmazsa rezervasyon otomatik EXPIRED olur

Kullanıcı POST /api/reservations/:id/confirm ile rezervasyonu onaylar:
HOLD → CONFIRMED dönüşümü yapılır
Kapasite başka biri tarafından kullanılmış olmaz
HOLD süresi dolmuş rezervasyonlar background worker ile otomatik iptal edilir ve kapasite geri yüklenir.

Bu sistemde yüksek eşzamanlı taleplerin doğru yönetilmesi için:
MySQL Transaction kullanımı
SELECT … FOR UPDATE ile satır kilitleme
Kapasite güncellemelerinde tutarlı davranış
Aynı etkinliğe aynı kullanıcı tarafından çift rezervasyon engeli
uygulanmıştır.

PROJE MİMARİSİ:
src
├── config
│   └── db.js
├── controllers
│   ├── auth.controller.js
│   ├── events.controller.js
│   └── reservation.controller.js
├── middlewares
│   └── auth.middleware.js
├── repositories
│   ├── event.repository.js
│   ├── reservation.repository.js
│   └── user.repository.js
├── services
│   ├── event.service.js
│   ├── reservation.service.js
│   └── user.service.js
└── routes
    ├── auth.routes.js
    ├── event.routes.js
    └── reservation.routes.js

Controller → Request yönetimi
Service → İş kuralları
Repository → Veri erişim katmanı
Middleware → Güvenlik ve doğrulama

Teknik Gereksinimler:
Node.js 18+
MySQL 8+
npm / yarn


