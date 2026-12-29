# Aşama 5 Aktarım incelemesi için devir ve hazırlık

[Ortak kurallardaki](shared-rules.md) kayıt bağlantılarını, devir eşiğini ve durum etiketlerini uygula.

Her faaliyet ve aktarım kapsamı için [Aşama 5 şablonuyla](../assets/stage-5-outputs.md) devir ve hazırlık notu üret. Aktarım değerlendirmesi istendiğinde [aday taslağı koşullarını](#aday-taslağı-koşulları) sağlayan gerçek dosya akışları için hukukçuya sunulacak aday taslağını hazırla. İstek devir, hazırlık veya olgusal haritalamayla sınırlıysa bu kapsamda kal.

## Önceki aşama kayıtları

- **Aşama 2.** Güncel `A-…` kaydını, aktarım ya da erişim operasyonunu, veri ve ilgili kişi kapsamını, bilinen alıcı ve akışları ve Aşama 5 hedefine özgü kararı al.
- **Aşama 3.** Aynı faaliyet, operasyon kapsamı ve Aşama 5 hedefine ait devir satırını, veri aktaran ile alıcının faaliyet bazlı rollerini, talimat ve alt sağlayıcı ilişkisini al. Rol veya alıcı belirsizse etkilediği akışı ve açık kaydı göster.
- **Aşama 4.** Varsa aynı amaç, veri, ilgili kişi ve ilgili alıcıya yapılan aktarım işlemini kapsayan işleme şartı kaydını al. Raporun tarihini veya sürümünü, aday numarasını ya da hukukçu kararı kimliğini, sonucu, kanıt sınırlarını ve açıkları bağla. Toplama, saklama ve farklı bir alıcıya aktarım için kaydedilen şartları kendi kapsamlarında tut.

Rapor tarihlerini veya sürümlerini göster. `A-…`, `K-…`, `E-…` ve `H-…` kimliklerini kaynak rapor zincirinde çözümle. Yeni kanıt ve açık kayıtları aynı zincirde tanımla.

## Esaslı incelemeye devir

Aşama 5 hedefinde aktaranı, fiilî alıcıyı ve aktarım veya erişim işlemini eşleştir. Kişi bağlantısı, alıcı veya akışın niteliği incelemeyi engelleyecek düzeyde belirsizse ilgili akışı beklet. Aktarımın gerçekleşmediği sonucunu gerekçeli kaynak bulgusuna dayandır.

## Olgusal haritalama ve Aşama 4 eşiği

Eşleşen Aşama 2 ve 3 kararları varsa Aşama 4 bağlantısı eksikken de olgusal akış haritalamasını sürdür. Aşama 4 bağlantısı yoksa veya kapsam uyuşmuyorsa akışın mekanizma durumunu `Ek kanıt gerekli` olarak kaydet ve ilgili işlemi Aşama 4'e yönlendir.

## Aday taslağı koşulları

Aktarım değerlendirmesi istendiğinde her akış için aşağıdaki koşulları birlikte uygula.

1. Ortak eşik uyarınca aktarımın Aşama 5 için `Devredilebilir` olduğunu doğrula.

2. Aynı faaliyetteki aynı amaç, ilgili kişi, veri, alıcı ve aktarım işlemi için Aşama 4'te kayıtlı işleme şartı adayını veya hukukçu kararını, kaynak raporu ve kayıt kimliğiyle bağla. Eşleşen kayıtta işleme şartı `Ek kanıt gerekli` durumundaysa açık kaydı ve durumunu Aşama 5 adayına taşı.
3. Aktaran ile alıcının hukuki kimliği ve rolünü, verinin kişisel veri niteliğini ve kişi bağlantısını, amacı ve veri alanlarını, aktarım veya erişim yöntemini, barındırma ülkesini, erişim yetkisi ülkelerini, bilinen fiilî erişim ülkelerini, ortamı, sıklığı ve sürekliliği kanıtla bağla. Uygulanabilir olmayan bir erişim alanını gerekçelendir. Test izlerini test ortamıyla, üretim yapılandırmasını yapılandırma kapsamıyla ve fiilî üretim gözlemini gözlenen olayla sınırla.

Bu koşullar aday açmayı engelliyorsa devir ve hazırlık notunda eksik kanıtı ve devam koşulunu göster. Devir uygunsa bilinen akış olgularını kaydet. Alıcı veya ülke belirsizliği, uygulanacak hükmü belirlemeyi engellediğinde mekanizma durumunu `Ek kanıt gerekli` olarak bırak. Aday tablosu yalnız koşulları karşılayan akışları içerir.

Koşullar sağlandığında [aktarım metodolojisiyle](stage-5-transfers.md) akışa özgü m. 8 veya m. 9 yollarını ve her yolun kanıtını incele. Adayı ilgili `H-…` kaydına bağla ve `Ek kanıt gerekli`, `Hukukçu değerlendirmesi gerekli` veya `Aday desteklenmedi` durumunu gerekçelendir. Nihai mekanizma tercihini yalnız ilgili akış ve kanıt sürümlerini kapsayan belgelenmiş hukukçu kararından aktar.

## Hazırlıkta aranacak kanıt

Aktarım adımını kimden kime, hangi amaçla, hangi kişi ve veri alanları için, hangi sistem veya yöntemle, hangi ortamda ve ne sıklıkta sorularıyla tarif et. Doğrudan gönderim, uzaktan erişim, yedek ve alt sağlayıcı adımlarını alıcı, ülke, amaç, veri veya erişim biçimi değiştiğinde ayrı ele al. Sonraki aktarım için önceki ve ilk akışa bağlı ayrı akış ve güvence kaydı aç. Barındırma ve yedekleme ülkelerini, erişim yetkisinin kapsadığı ülkeleri ve fiilî erişimin gerçekleştiği ülkeleri ayrı doğrula. Yetki, erişim ve indirme için ayrı olgu yaz. Alıcı veya ülke belirsizse ilgili alana `Belirsiz` yaz. Alıcı belirsizliği aktarımın niteliğini belirlemeyi engelliyorsa kapsamı `Bekletilir` tut. Bilinen alıcı için ülke açıkken akışın bilinen kısmı kaydedilebilir. Uygulanacak hüküm belirlenene kadar sınıflandırmayı açık bırak ve mekanizma adayı açma.

Hukuki kimlik ve rol için maskelenmiş sözleşmeyi, ekleri, Aşama 3 rol kaydını ve alt sağlayıcı listesini bağla. Konum için mimariyi, bölge ayarlarını, yedek ve replikasyon hedeflerini iste. Destek yetkisi için rol ayarı ve prosedürü, fiilî erişim, ülke, indirme ve sıklık için maskelenmiş olay, zaman ve erişim kanıtını veya güvenilir süreç kaydını kullan. Tasarım beyanı, sentetik iz, üretim yapılandırması ve fiilî üretim gözlemi için ayrı kanıt sınırı kaydet. Ham üretim kayıtlarını ve gerçek kişi verilerini isteme.

Yeni açıklayıcı kanıt geldiğinde `K-…` kaydını aç, etkilenen `E-…` kaydını yeniden değerlendir ve iki devir kararının kapsamını tekrar kontrol et. Yeni faaliyet, bağımsız amaç veya operasyon ya da eksik hedef kararı için Aşama 2'ye dön. Alıcı veya başka bir tarafın rol değerlendirmesi değişirse Aşama 3'e dön. Aktarım amacı ya da veri kapsamı mevcut işleme şartı kaydını değiştiriyorsa Aşama 4 bağlantısını yeniden değerlendir. Her dönüşü ve devam koşulunu ilgili kayıtla gerekçelendir.
