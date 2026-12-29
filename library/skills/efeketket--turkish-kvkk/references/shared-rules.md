# Ortak rapor ve devir kuralları

## Rapor başlığı

Seçilen aşamanın şablonundaki tek `# Aşama …` başlığıyla başla. Ortak alanları ve kapsam notunu koru. Rapora ait tarih ve sürümü, incelenen belgenin veya yazılımın tarih ve sürümünden ayır. Bilinmeyeni belirt. Kaynak rapor yoksa `—` yaz. Özette ana bulguyu, devamı engelleyen açığı ve sonraki adımı kısaca belirt.

Modu [giriş yönergesine](../SKILL.md) göre `Gerçek dosya` veya `Sentetik metodoloji incelemesi` olarak yaz. Aşama 4 ve 5’te yalnız hazırlık yapıldıysa nitelik `Devir ve hazırlık`, aday üretildiyse `Aday değerlendirme taslağı` olur. Aşama 6 ve 7’de gerçek dosyada `Hazırlık ve olgusal inceleme`, açıkça istenmiş kurgu çalışmasında `Sentetik metodoloji taslağı` kullan. Her alana tek değer yaz. Mod değişikliği devir koşullarını kaldırmaz.

## Kayıt bağlantıları

- İnceleme paketinde her rapora tekil kimlik ver. Aşama numarasının önüne S koy (`S2`). Aynı aşamanın başka bir dosyası veya birlikte kullanılan ayrı sürümü için tireyle ayrılmış ASCII harf veya rakamlardan oluşan kısa bir ek kullan (`S2-b`, `S2-v3`). Rapor başlığında ve önekte kimliği düz metinle yaz. Şablondaki S1 ve S2 örneklerini kullandığın kaynak kimlikleriyle değiştir. Aynı rapora sonraki atıflarda aynı kimliği kullan. Revizyonda aynı kaydın yerel numarasını koru. Önceki sürüme özgü bir bulguya atıf yaparken o sürümün önekini kullan. Eski veya çakışan kimlikler için kaynak listesinde dosyayı ayırt eden bir takma ad tanımla.
- `Kaynak raporlar` alanında kullanılan her öneki kaynak rapora, varsa yoluna, tarihine ve sürümüne bağla. Önceki raporun aktardığı bir kaydın ilk kaynağını da belirt. Bir kesit kullanıyorsan kanıt sınırını açıkla.
- Yerel kayıtları tür ve numarayla yaz (`K-011`). Başka bir raporun kayıtlarına ilk tanımlandıkları raporun kimliğiyle atıf yap (`S2/K-011`). Bu kural faaliyet, süreç, ön rol, kanıt, açık ve hukuki kaynak dahil bütün kayıtlar için geçerlidir. Numaralı alt kayıtları da raporuyla tanımla (örneğin `S6-b / ortam 2`). Şablonlardaki öneksiz tür yer tutucularını kaynağa göre tamamla.
- `S2/K-011` ile `S6/K-011` ayrı kanıtlardır. Aşama 3’te izlenen `S1/E-002`, Aşama 4’e yine `S1/E-002` olarak geçer. Açığın durumu değişirse gerekçeyi ve yeni kanıtı ekle. Aynı kanıtı yeniden tanımlama. Kimlikleri ayrı ayrı yaz. Kaynağı belirlenemeyen bağlantıyı tahmin etme, eksik raporu veya kaydı iste.
- Teslim öncesi her atfı ilgili raporda ve kapsamda çözümle. Geçiş ölçütlerinin her birini en az bir dayanak kimliğiyle gerekçelendir. Şablonda varsa genel sonucu ve aktarım notunu ayrı maddelerde ver. Aktarım notunda açık kimliklerini tam yaz.

## Esaslı incelemeye devir

Aşama 4–7 için her faaliyet ve alt kapsamı ayrı incele. Amaç, veri, ilgili kişi, operasyon, taraf, ortam ve varsa kopya düzeyinde yalnız örtüşen kısmı kullan.

1. Aşama 2 ana envanterindeki faaliyet güncel olmalı. Tarihsel olanı revizyon kaydına bağla.
2. Aşama 2 aynı faaliyet, kapsam ve hedef aşama için gerekçeli `Devredilebilir` kararı vermiş olmalı.
3. Aşama 3 aynı faaliyet, kapsam ve hedef için rol bağlantısıyla gerekçeli `Devredilebilir` esaslı devir kararı vermiş olmalı. Devralınan veya yeni bir açık bu incelemeyi engellememeli.

| Kaynak durum veya koşul | Hedefte esaslı devir | İzin verilen işlem |
| --- | --- | --- |
| Üç koşul da sağlandı | Devredilebilir | Aşamaya ve moda özgü ek eşikleri kontrol et. |
| Aşama 2’de Sınırlı devredilebilir veya Aşama 3’te Kısıtlı | Bekletilir | Yalnız kaynak kararın izin verdiği hazırlığı, olgu kaydını ve bilgi toplamayı yürüt. |
| Bekletilir, eksik karar, kapsam uyuşmazlığı veya engelleyici açık | Bekletilir | Etkilenen kapsamı, engeli, açık kaydı, istenen maskelenmiş kanıtı ve devam koşulunu yaz. |
| Hedefin o kapsama uygulanmadığı gerekçeli kaynak kararla gösterildi | Uygulanmaz | Dayanağı ve kapsamı taşı. Karar yokluğu tek başına yeterli olmaz. |

Kaynak kararları ayrı göster. Yalnız `Devredilebilir` kapsamda aday veya esaslı taslak açılabilir. Aşama 6 ve 7’de gerçek dosya çıktısı her durumda olgusal hazırlıkla sınırlıdır. Yeni kanıtı kaydet, ilgili açığı ve devirleri yeniden değerlendir. Yeni amaç veya faaliyet için Aşama 2’ye, değişen rol veya talimat için Aşama 3’e gerekçeli dönüşü belirt. Eksik hedef kararını kendin tamamlama.

## Durumların aşamalar arasında taşınması

| Kaynak alanı | Hedefte kullanım |
| --- | --- |
| Aşama 2 özel nitelik · Doğrulandı | Aşama 4’te aynı veri ve yöntem için kanıtı yeniden kontrol et. |
| İhtimal veya Değerlendirilemedi | Belirsizliği ve açık kaydı taşı. Aşama 4’te belirsizlik sürüyorsa `Şüphe var — doğrulanmadı` ve gereken kanıtı yaz. |
| Gösterge yok | Taranan kapsamı koru. `Özel nitelikli veri olmadığı değerlendirildi` için içerik ve yönteme ilişkin ayrıca dayanak gerekir. |
| Olgusal durum · Doğrulandı, Kısmen doğrulandı, Doğrulanamadı veya Çelişkili | Kaynağı, ortamı ve sınırı koru. Aşama 4’te önlem uygulaması gösterilemediyse ilgili alanda `Doğrulanmadı — ek kanıt gerekli` kullan. |

Kanıtın durumunu, aday değerlendirmesini ve devir kararını ayrı tut. Test gözlemini üretime genelleme. `Hukukçu karar kaydı` bölümünde yalnız belgelenmiş kararı, kaynağını ve geçerli olduğu kapsamı aktar. Karar yoksa nihai tercih üretme.
