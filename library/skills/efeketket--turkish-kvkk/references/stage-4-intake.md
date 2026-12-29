# Aşama 4 İşleme şartları için devir ve hazırlık

[Ortak kurallardaki](shared-rules.md) kayıt bağlantılarını, devir eşiğini ve durum etiketlerini uygula.

Aşama 2 ana envanterinden güncel faaliyetleri ve faaliyet bazlı devir kararlarını, Aşama 3 raporundan Aşama 4 devir satırlarını, rol bağlantılarını, kanıtları ve açık kayıtları al. Her devir kararının ait olduğu rapor sürümünü veya tarihini göster. Kimlikleri kendi rapor zinciri içinde çözümle. Önceki rapor veya ilgili kayıt eksikse etkilenen kapsamı ve istenecek girdiyi belirt.

## Esaslı incelemeye devir

[İşleme şartı incelemesinde](stage-4-processing-conditions.md) amaç, veri kategorisi ve işlem bazında Aşama 4 hedefini kontrol et. Aday satırlarını yalnız devredilebilir kapsamlara aç.

Fiziksel kayıt için KVKK m. 2 kapsamı açık kaldığında ilgili kaydı ve hazırlık koşullarını taşı. Sentetik ortamda tetikleyici veya amaç doğrulandığında kişi bağlantısını ve üretim kullanımını ayrı değerlendir. Her bekletilen kapsam için engeli, varsa mevcut `E-…` kaydını ve incelemeye devam koşulunu bağla. Önceki raporlarda kaydı olmayan bir engel için `E-…` kaydı aç.

## Yeni kanıt ve önceki aşamaya dönüş

1. Yeni kanıtı `K-…` kimliğiyle, kaynağı ve ortam sınırıyla kaydet. İlgili `E-…` kaydını yeniden değerlendir. Maskelenmiş alan eşlemesi veya fiziksel kayıtların arama ölçütleri gibi mevcut faaliyeti açıklayan kanıtta, Aşama 2 ve Aşama 3 kararlarının aynı kapsamı ve Aşama 4 hedefini hâlâ karşılayıp karşılamadığını kontrol et. Geçerli kararların ikisi de kapsamı karşılıyorsa devam et.
2. Mevcut kapsamda veri kategorisi veya işleme biçimi değiştiğinde faaliyet sınırını, devir kapsamını ve rol bağlantısını yeniden değerlendir. Kanıt rol veya taraf değerlendirmesini değiştiriyorsa etkilenen kapsamı Aşama 3'e gönder. Güncellenen rol ve devir kararını tekrar kontrol et.
3. Yeni faaliyet, bağımsız amaç veya operasyon ortaya çıktığında ya da mevcut karar yeni kapsamı veya Aşama 4 hedefini karşılamadığında Aşama 2'ye gerekçeli dönüş yap. Amaç veya faaliyetin ayrıştırılmasını, envanter güncellemesini ve hedefe özgü kararı Aşama 2'ye bırak. Önceki karar `Bekletilir` ise aynı kapsam için güncel, gerekçeli bir Aşama 2 kararı ve onunla eşleşen Aşama 3 devir kararı gerekir.

## Devir ve hazırlık notu

Her faaliyet ve kapsam için amacı, varsa Aşama 3 rol bağlantısını ve ilgili veri kategorisini kaynak raporlardan aktar. Eşleşen Aşama 3 devir satırındaki faaliyet kimliğini ve kapsam adını koru. Aşama 2'de henüz faaliyet olarak kaydedilmemiş bağımsız bulgunun dönüşünü tablonun dışında, kendi `K-…` ve `E-…` bağıyla göster. `A-…`, `K-…`, `E-…` ve varsa `H-…` kimliklerini kendi bağlamlarıyla kullan. Aşama 2 ve Aşama 3'e dönüş ihtiyacını kapsam bazında gerekçelendir. Yeni kanıt yoksa bu alanı `Yeni kanıt yok` olarak doldur. Devri engelleyen açıkları, aday incelenirken giderilebilecek açık kalemlerden ayır.

| Faaliyet ve kapsam | Aşama 2 kararı ve dayanağı | Aşama 3 devir durumu | Esaslı incelemeye devir | Amaç, veri ve rol bağlantısı | Hazırlık işi | Yeni kanıtın faaliyet sınırına etkisi | Aşama 2'ye dönüş | Aşama 3 rol güncellemesi | Engelleyen açık ve devam koşulu | Kanıt ve açık kayıt |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
