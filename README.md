# TaskFlow – Görev ve Proje Yönetim Sistemi

## 1. Projenin Amacı

TaskFlow, bir yazılım şirketinin ekip içerisindeki görevleri
oluşturmasını, çalışanlara atamasını ve görevlerin durumlarını
takip etmesini sağlayan bir REST API projesidir.

## 2. Proje Senaryosu

Bir yazılım şirketi, çalışanlarının sorumluluklarını ve
projelerdeki görevleri takip etmek istemektedir.

Bu amaçla görevlerin oluşturulabildiği, listelenebildiği,
görüntülenebildiği, güncellenebildiği ve silinebildiği
bir backend sistemi geliştirilecektir.

## 3. Temel Sistem Özellikleri

- Yeni görev oluşturma
- Görevleri listeleme
- Görev detaylarını görüntüleme
- Görev bilgilerini güncelleme
- Görev silme

## 4. Kullanılacak Teknolojiler

- Node.js
- Express.js
- JavaScript
- REST API
- Postman

## 5. Kurulum ve Çalıştırma

### Gereksinimler

- [Node.js](https://nodejs.org/) (v18 veya üzeri önerilir)
- npm (Node.js ile birlikte gelir)

### Kurulum Adımları

1. Proje klasörüne gidin:
   ```bash
   cd "Backend Project TaskFlow"
   ```

2. Bağımlılıkları yükleyin:
   ```bash
   npm install
   ```

3. Sunucuyu başlatın:
   ```bash
   node src/server.js
   ```

Sunucu varsayılan olarak `http://localhost:3000` adresinde çalışır.

### API Endpoint'leri

| Yöntem | Endpoint | Açıklama |
| --- | --- | --- |
| `GET` | `/` | API durum kontrolü |
| `POST` | `/tasks` | Yeni görev oluşturma |
| `GET` | `/tasks` | Tüm görevleri listeleme |
| `GET` | `/tasks/:id` | ID'ye göre görev detayı |
| `PUT` | `/tasks/:id` | Görev bilgilerini güncelleme |
| `DELETE` | `/tasks/:id` | Görev silme |

## 6. Ekran Görüntüleri

### Görev Oluşturma (POST)

![POST İsteği 1](ekran%20g%C3%B6r%C3%BCnt%C3%BCleri/Post1.png)

![POST İsteği 2](ekran%20g%C3%B6r%C3%BCnt%C3%BCleri/Post2.png)

### Görevleri Listeleme ve Görüntüleme (GET)

![GET İsteği 1](ekran%20g%C3%B6r%C3%BCnt%C3%BCleri/Get1.png)

![GET İsteği 2](ekran%20g%C3%B6r%C3%BCnt%C3%BCleri/Get2.png)

### Görev Güncelleme (PUT)

![PUT İsteği](ekran%20g%C3%B6r%C3%BCnt%C3%BCleri/Put.png)

### Görev Silme (DELETE)

![DELETE İsteği](ekran%20g%C3%B6r%C3%BCnt%C3%BCleri/Delete.png)

### Hata Kontrolleri

![Hata Kontrolü 1](ekran%20g%C3%B6r%C3%BCnt%C3%BCleri/ErrorControl1.png)

![Hata Kontrolü 2](ekran%20g%C3%B6r%C3%BCnt%C3%BCleri/ErrorControl2.png)
