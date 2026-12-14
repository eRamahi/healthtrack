
# HealthTrack – Kişisel Sağlık Takip Paneli

## Proje Açıklaması

HealthTrack, kullanıcıların tansiyon, nabız ve kilo ölçümlerini
kaydedebildiği ve geçmiş ölçümlerini grafikler üzerinden
takip edebildiği bir web uygulamasıdır.

Proje, Web Geliştirme – Yapay Zeka eğitimi kapsamında
geliştirilmiştir.

## Özellikler

- Sağlık ölçümü ekleme, düzenleme ve silme
- Güncel ölçümleri gösteren özet kartları
- Tansiyon, nabız ve kilo grafikleri
- Tarihe göre sıralanan ölçüm geçmişi
- LocalStorage ile verilerin saklanması
- Mobil ve masaüstü uyumlu tasarım
- Temel veri giriş kontrolleri
- Kayıt silme onay mekanizması

## Kullanılan Teknolojiler

- HTML5
- CSS3
- JavaScript
- React
- Vite
- Recharts
- Lucide React
- LocalStorage
- Node.js ve npm
- Visual Studio Code

## Kurulum ve Çalıştırma

Projenin çalıştırılabilmesi için Node.js ve npm gereklidir.

Proje klasöründe aşağıdaki komutları çalıştırın:

```bash
npm install
npm run dev
```

Tarayıcıda http://localhost:5173 adresini açın.

Üretim sürümü oluşturmak için:

```bash
npm run build
```

## Yapay Zeka Kullanımı

Geliştirme sürecinde ChatGPT kullanılmıştır.

Yapay zeka desteği alınan aşamalar:

- Proje fikrinin belirlenmesi
- Uygulama özelliklerinin planlanması
- Teknoloji seçimi
- React bileşenlerinin geliştirilmesi
- CSS ve responsive arayüz tasarımı
- LocalStorage entegrasyonu
- Test senaryolarının hazırlanması
- Proje dokümantasyonu

Üretilen kodlar geliştirme ortamında çalıştırılmış ve
uygulamanın temel fonksiyonları manuel olarak test edilmiştir.

## Testler

- Kayıt ekleme: Başarılı
- Kayıt düzenleme: Başarılı
- Kayıt silme: Başarılı
- Grafiklerin güncellenmesi: Başarılı
- Sayfa yenileme sonrası veri saklama: Başarılı
- Mobil ekran simülasyonu (440 px): Başarılı

## Ekran Görüntüleri

### Ana Sayfa

![Dashboard](screenshots/dashboard.png)

### Grafikler

![Grafikler](screenshots/charts.png)

### Ölçüm Geçmişi

![Ölçüm Geçmişi](screenshots/history.png)

## Veri Gizliliği ve Sınırlılıklar

Veriler tarayıcının LocalStorage alanında saklanır.
Herhangi bir sunucuya gönderilmez.

Kullanıcı hesabı, bulut senkronizasyonu ve şifreli
veri saklama özellikleri bulunmamaktadır.

Ekran görüntülerindeki ölçümler sentetik örnek verilerdir.
Uygulama eğitim amaçlıdır ve tıbbi teşhis aracı değildir.

## Geliştirici

- Ehab Ramahi
- Eğitim: Web Geliştirme – Yapay Zeka
- Eğitmen: Onur Yalçın
- Yıl: 2026
