# agent-kit

*English: [README.md](README.md)*

[Claude Code](https://code.claude.com/docs) için 173 ajandan kurulu bir ekip, tek başına çalışanlar için. Ne istediğini tek cümleyle söylersin: bir oyun, bir site, bir telefon uygulaması, bir program, bir makale, bir cihaz, veriden bir yanıt, bir 3D baskı. Ekip bunun için ne gerektiğini bulur, sana bir plan gösterir, görebileceğin veya deneyebileceğin adımlarla yapar ve her adımı, onu yapmamış birine denetletir. Sen evet, hayır ya da neyi beğenmediğini söylersin.

**Ajan** (Claude Code buna subagent der), kendi görevi olan bir Claude'dur: çizim, test veya hukuk gibi. Adlarını bilmen gerekmez: kimin çalışacağını konuştuğun Claude, yani **beyin** seçer.

## Başlangıç

Claude Code, [Node.js](https://nodejs.org) 18.20 veya daha yenisi ve git gerekir. Bir terminalde:

```
git clone https://github.com/erenisci/agent-kit.git
cd agent-kit
node install.mjs          # kiti ~/.claude içine kopyalar
node tests/check.mjs      # "Nothing broken." demeli
```

Ajanlar bir projenin belgelerini [acta](https://github.com/erenisci/acta) ile tutar. Bu, kitin parçası olmayan ayrı bir eklentidir. Claude Code içinde:

```
/plugin marketplace add erenisci/acta
/plugin install acta@acta
```

Claude Code'u tamamen kapat, çünkü açık kalan oturum yeni ajanları görmez. Sonra herhangi bir projenin klasöründe terminal aç, `claude` yaz ve fikrini kendi dilinde anlat.

| Ne yazarsın | Ne olur |
| - | - |
| fikrini, kendi cümlelerinle | beyin kimin çalışacağını seçer |
| `/kickoff` | önce hız, duraklar, denetim ve dil sorulur |
| `/studio` | ajanların nasıl çalıştığını gösterir veya değiştirir |
| "aynı anda", "sırayla", "yavaş yavaş" | yalnızca o iş için hız değişir |
| "adım adım göster", "sen hallet", "denetimsiz" | yalnızca o iş için duraklar ve denetim değişir |
| "güncel miyiz?" | `upgrader` yeni sürümlere bakar, önerir |

**Kurmadan önce bil:**

- Claude Code'u **bütün** projelerinde değiştirir: `~/.claude/CLAUDE.md` dosyasına bir kural bölümü, ajanları, yaklaşık 107 MB'lık bir kütüphaneyi ve üç ayarı ekler. Değiştirdiği kendi dosyalarının önce kopyasını alır. Hepsi ve nasıl kaldırılacağı [INSTALL.md](INSTALL.md) içinde (İngilizce).
- Bazı işler başka programlar da ister: Blender, OrcaSlicer veya bir kartın araçları gibi. Ajanlar hangisinin gerektiğini söyler, sen evet demeden hiçbir şey kurmaz.
- Ajanlar kullanım hakkından daha fazlasını harcar: kıyaslamamızda çoğu, düz Claude'un iki ila dört katını harcadı. Küçük işlerde daha iyi değiller: [Ne kadar iyi?](#ne-kadar-iyi)
- Windows 11'de yapıldı ve denendi. Linux'ta (Ubuntu) yalnızca kurulum sınandı, orada henüz hiçbir ajan çalışmadı. macOS'ta hiçbir şey sınanmadı: GitHub'da boş makine yoktu.

## Bir iş nasıl ilerler

1. **Anlar.** En fazla bir soru sorar.
2. **Araştırır**, bilinmeyen bir şey varsa.
3. **İlk evetin:** ne yapılacak, kim yapacak, hangi sırayla.
4. **Çalışır**, görebileceğin küçük adımlarla.
5. **Denetler**, işi yapmamış biri.
6. **İkinci evetin**, ya da neyi beğenmediğin.

Ajanlar birbirini ve sohbeti görmez, her birine işi beyin yazar. Bir ajan önce kendinden önceki ajana, sonra beyne soru sorabilir. Sana yalnızca beyin sorar.

**Sen evet demeden asla:** yayınlamak, göndermek, para harcamak, silmek, kurmak. Bu, metinlerdeki bir kuraldır, kilit değildir. Kilit, komut çalıştırmadan önce sana soran Claude Code'un kendisidir: onu açık bırak.

**GitHub'a bir şey gitmeden önce** projeye bir bekçi takılabilir: içinde gizli anahtar ya da kişisel bilgi olan her commit'i durdurur. Nasıl takılacağı [INSTALL.md](INSTALL.md#guard-for-your-projects) içinde.

## Ne kadar iyi?

1 Ocak 2027 durumu. 12 baskı ajanı dışında her ajan bir kez sınandı, çoğu bir iki kısa soruyla. Bunların hepsi geçti, ikisi ancak ikinci turda. Bu bir ilk denemedir, uzun işler için kanıt değildir.

| Bölüm | Nasıl sınandı | Henüz denenmeyen |
| - | - | - |
| Temel (17) | 26 Aralık 2026, her birine bir iki soru | ikisinin düz Claude ile kıyaslanması |
| Oyun (20) | 26 Aralık 2026, her birine bir iki soru | örnek seslere, modellere ve oyunlara bakarak çalışmak |
| Web (22) | 30 ve 31 Aralık 2026: dokuzu gerçek bir sitenin bir parçasını yaptı, on üçü tek bir soru aldı. Site gerçek bir Android telefonda açıldı | iPhone, gerçek ödeme hesabı, gerçek dil modeli |
| Mobil (20) | 31 Aralık 2026, her birine tek soru, tarayıcıda ve testlerle. Deneme uygulaması gerçek bir Android telefonda ve bir iPhone'da, Expo Go deneme uygulaması içinde çalıştı | kendi kurulum dosyası |
| Masaüstü (20) | 31 Aralık 2026, her birine tek soru, ikisine ikinci tur gerekti. Tek bir Windows 11 bilgisayarda | ürettikleri kurulum dosyasını çalıştırmak, macOS, Linux |
| Akademik (23) | 31 Aralık 2026, her birine tek soru | tez bölümü gibi uzun bir metin |
| Gömülü sistem (16) | 1 Ocak 2027, her birine içinde gizli tuzak olan tek soru | gerçek bir kart, kart için derleme |
| Veri (20) | 1 Ocak 2027, her birine içinde gizli tuzak olan tek soru. Sayıların çoğunu beyin yeniden hesapladı | Kaggle ya da Colab'da eğitim |
| Baskı (15) | 1 Ocak 2027, üç ajana beş gündelik istek. Dört modelin de yüzeyi kapalıydı, açık yeri yoktu ve gerçek dilimleyiciden geçti | öteki 12 ajan, gerçek bir baskı |

**Düz Claude'a karşı:** yalnızca temeldeki 15 ajan kıyaslandı. 5'i daha iyi (`architect`, `lawyer`, `market-strategist`, `naming-strategist`, `research-practice`), 10'u aynı, çoğu iki ila dört kat pahalı.

Yani küçük ve net işleri beynin tek başına yapması daha iyi. Ajanlar uzun işler, özel programlar ve ikinci bir göz için.

## Ekip

**173 ajan, 41 rafta 427 hazır skill, bize ait 5 skill.** Skill, bir işin nasıl iyi yapılacağını ajana anlatan metindir; raf, bir alana uyan skill'lerin listesidir.

```
SEN  (fikir, evet, hayır)
└── BEYİN  (konuştuğun Claude; kuralları brain.md)
    │
    ├── TEMEL, her projede aynı (17)
    │   ├── Araştırma    researcher ─ research-papers, research-practice, research-tools
    │   ├── Plan         architect, lawyer
    │   ├── Marka        market-strategist, naming-strategist, brand-maker
    │   ├── Kalite       reviewer, debugger, security, defender
    │   └── Bakım        doc-keeper, github-manager, translator, upgrader
    │
    ├── OYUN, yalnızca oyunlarda (20)
    │   ├── Tasarım      game-designer, game-level-designer, game-balance-designer, game-storyteller
    │   ├── Sanat        game-art-director, game-artist-2d, game-modeler-3d, game-animator,
    │   │                game-technical-artist, game-ui-designer
    │   ├── Kod          game-programmer, game-engine-programmer, game-npc-ai, game-network-programmer
    │   ├── Ses          game-sound-designer
    │   ├── Kalite       game-tester, game-performance
    │   └── Yayın        game-publisher, game-community, game-trailer
    │
    ├── WEB, siteler ve web uygulamaları için (22)
    │   ├── Tasarım      web-art-director, web-ux-designer, web-ui-designer, web-writer,
    │   │                web-artist-2d, web-motion
    │   ├── 3D           web-artist-3d, web-3d-developer
    │   ├── Kod          web-platform-engineer, web-frontend, web-backend, web-database,
    │   │                web-payments, web-cms, web-ai-engineer
    │   ├── Kalite       web-tester, web-performance
    │   └── Yayın        web-publisher, web-seo, web-growth, web-community, web-video
    │
    ├── MOBİL, iPhone ve Android uygulamaları için (20)
    │   ├── Tasarım      mobile-art-director, mobile-ux-designer, mobile-ui-designer, mobile-writer,
    │   │                mobile-artist-2d, mobile-motion, mobile-3d
    │   ├── Kod          mobile-platform-engineer, mobile-developer, mobile-data, mobile-backend,
    │   │                mobile-native-developer, mobile-payments, mobile-ai-engineer
    │   ├── Kalite       mobile-tester, mobile-performance
    │   └── Yayın        mobile-publisher, mobile-growth, mobile-community, mobile-video
    │
    ├── MASAÜSTÜ, Windows, macOS ve Linux programları için (20)
    │   ├── Tasarım      desktop-art-director, desktop-ux-designer, desktop-ui-designer, desktop-writer,
    │   │                desktop-artist-2d, desktop-3d
    │   ├── Kod          desktop-platform-engineer, desktop-developer, desktop-frontend, desktop-data,
    │   │                desktop-backend, desktop-native-developer, desktop-payments, desktop-ai-engineer
    │   ├── Kalite       desktop-tester, desktop-performance
    │   └── Yayın        desktop-publisher, desktop-growth, desktop-community, desktop-video
    │
    ├── AKADEMİK, okul, üniversite ve araştırma için (23)
    │   ├── Dersler      academic-course-keeper, academic-transcriber, academic-note-maker, academic-tutor,
    │   │                academic-problem-solver, academic-exam-maker, academic-planner
    │   ├── Araştırma    academic-paper-reader, academic-literature, academic-method, academic-data-analyst,
    │   │                academic-interview-analyst, academic-ethics
    │   ├── Yazım        academic-writer, academic-editor, academic-source-keeper, academic-figure-maker,
    │   │                academic-application-writer, academic-thesis-guide
    │   └── Teslim       academic-document-maker, academic-presenter, academic-journal-publisher, academic-examiner
    │
    ├── GÖMÜLÜ, cihazlar için: Arduino, ESP32, Raspberry Pi ve diğerleri (16)
    │   ├── Kurulum      embedded-hardware-designer, embedded-wiring-guide, embedded-circuit-designer,
    │   │                embedded-power-engineer, embedded-interface-designer
    │   ├── Kod          embedded-firmware-developer, embedded-linux-developer,
    │   │                embedded-driver-developer, embedded-rtos-developer, embedded-connectivity,
    │   │                embedded-control-engineer, embedded-ai-engineer, embedded-backend,
    │   │                embedded-platform-engineer
    │   ├── Kalite       embedded-tester
    │   └── Yayın        embedded-publisher
    │
    ├── VERİ, analiz, makine öğrenmesi ve yapay zekâ için (20)
    │   ├── Veri         data-planner, data-collector, data-engineer, data-annotator
    │   ├── Yanıtlar     data-analyst, data-statistician, data-visual-designer, data-storyteller
    │   ├── Modeller     data-ml-engineer, data-forecaster, data-deep-learner, data-vision-engineer,
    │   │                data-audio-engineer, data-llm-engineer, data-ai-engineer
    │   ├── Çalıştırma   data-mlops-engineer, data-performance
    │   ├── Kalite       data-tester, data-model-auditor
    │   └── Yayın        data-publisher
    │
    └── BASKI, 3D yazıcılar için (15)
        ├── Plan         print-planner, print-measurer, print-material-engineer, print-art-director
        ├── Model        print-designer, print-mechanism-designer, print-board-game-designer,
        │                print-sculptor, print-mesh-engineer
        ├── Baskı        print-slicer, print-machine-engineer, print-troubleshooter, print-finisher
        ├── Kalite       print-tester
        └── Yayın        print-publisher
```

Bir ürün, bir bölüm: her bölüm yalnızca temel ekip ve kendi ajanlarıyla çalışır. Bütün bölümler birlikte kurulur ve bir proje birkaçını birden kullanabilir: site isteyen bir oyun, sitesi için web bölümünü açar. Beyin yalnızca işe gereken ajanları çağırır, küçük bir siteyi kendisi yapar.

Bölümü olmayan bir alanda, örneğin ürünün kendisi müzik olduğunda, beyin temel ajanlar ve raflarla işi kendisi yapar.

Her ajan ne işe yarar:

<details>
<summary><b>Temel</b>, 17 ajan</summary>

| Ajan | Ne işe yarar |
| - | - |
| `researcher` | geniş sorular, alttaki üçünü yönetir |
| `research-papers` | bilimsel makaleler, ölçülmüş bilgi |
| `research-practice` | başkaları nasıl yapıyor, kullanıcılar neyi seviyor |
| `research-tools` | en iyi skill, program, kütüphane |
| `architect` | koddan önce nasıl kurulacağı |
| `lawyer` | veri, lisans, sözleşme, çocuklar, dünya geneli. Gerçek avukat için taslak |
| `market-strategist` | kimin için, onlara nasıl ulaşılır |
| `naming-strategist` | isim |
| `brand-maker` | logo, dil, ürünün dışındaki görünüm |
| `reviewer` | biten her türlü işi denetler |
| `debugger` | ilk denemede çözülmeyen hatalar |
| `security` | açıklar, sızıntılar, bu bilgisayardaki sitenin taraması |
| `defender` | `security`'nin bulduğu açıkları kapatır, projeyi sağlamlaştırır, yedek, saldırı sonrası ilk saatler |
| `doc-keeper` | proje belgeleri, acta ile |
| `github-manager` | GitHub'daki her şey: README, bulunmak, katkıcılar, sürümler |
| `translator` | anlamına göre çeviri |
| `upgrader` | proje, skill, program ve model sürümleri |

</details>

<details>
<summary><b>Oyun</b>, 20 ajan</summary>

| Ajan | Ne işe yarar |
| - | - |
| `game-designer` | kurallar, oyuncunun hissi, düşman ne ister |
| `game-level-designer` | odalar, yollar, ilk ne görülür |
| `game-balance-designer` | sayılar, simülasyonla |
| `game-storyteller` | dünya, yaratıklar, metinler |
| `game-art-director` | her şeyin görünümü |
| `game-artist-2d` | çizim, kart, ikon (Krita, Inkscape) |
| `game-modeler-3d` | model (Blender) |
| `game-animator` | hareket (Blender ve oyun motoru) |
| `game-technical-artist` | ışık, sis, shader, efekt |
| `game-ui-designer` | oyunun içindeki ekranlar |
| `game-programmer` | oyunun kendisi |
| `game-engine-programmer` | kayıt, yükleme, build |
| `game-npc-ai` | düşünen karakterler |
| `game-network-programmer` | çok oyunculu |
| `game-sound-designer` | efekt, ortam, müzik |
| `game-tester` | oynar, hata bulur |
| `game-performance` | hız ve boyut |
| `game-publisher` | Steam, itch.io ve diğer mağazalar |
| `game-community` | paylaşımlar ve oyuncular |
| `game-trailer` | oyunun filmleri |

</details>

<details>
<summary><b>Web</b>, 22 ajan</summary>

| Ajan | Ne işe yarar |
| - | - |
| `web-art-director` | sitenin genel görünümü, biten sayfaları denetler |
| `web-ux-designer` | sayfalar, menü, akışlar, formlar |
| `web-ui-designer` | ekranlar ve parçalar, bütün hâlleriyle |
| `web-writer` | sayfa metinleri, butonlar, hata mesajları |
| `web-artist-2d` | çizim, ikon, arka plan (Inkscape, Krita) |
| `web-motion` | hareket, kaydırma sahneleri |
| `web-artist-3d` | telefonda hızlı açılan modeller (Blender) |
| `web-3d-developer` | tarayıcıda 3D sahne, VR ve AR |
| `web-platform-engineer` | kurulum, build, önbellek, ortamlar |
| `web-frontend` | tarayıcıda çalışan taraf |
| `web-backend` | sunucu, API, giriş, canlı bağlantı |
| `web-database` | tablolar, yavaş sorgular, değişiklik, gerçekten geri dönen yedek |
| `web-payments` | ödeme, hazır giriş servisleri, yerine ulaşan e-posta |
| `web-cms` | WordPress, mağaza, içerik paneli |
| `web-ai-engineer` | sohbet, akıllı arama, kendi belgelerinden cevap |
| `web-tester` | telefonda ve bilgisayarda dener, erişilebilirlik dahil |
| `web-performance` | siteyi hızlandırır |
| `web-publisher` | barındırma, alan adı, yayına alma, alarm |
| `web-seo` | arama motorunda ve yapay zekâ cevaplarında bulunmak |
| `web-growth` | ziyaretçi sayıları, nerede vazgeçiliyor, A/B testi |
| `web-community` | blog, bülten, paylaşımlar |
| `web-video` | sitenin filmleri |

</details>

<details>
<summary><b>Mobil</b>, 20 ajan</summary>

| Ajan | Ne işe yarar |
| - | - |
| `mobile-art-director` | genel görünüm |
| `mobile-ux-designer` | ekranlar, ilk açılış, izinler, bildirimler |
| `mobile-ui-designer` | telefona ait hissettiren ekranlar |
| `mobile-writer` | metinler, izin cümleleri, mağaza yazısı |
| `mobile-artist-2d` | uygulama ikonu, mağaza görselleri |
| `mobile-motion` | dokunma hareketleri ve animasyon |
| `mobile-3d` | 3D model ve sahne, AR |
| `mobile-platform-engineer` | kurulum, derleme, Expo güncelleme |
| `mobile-developer` | uygulamanın kendisi, Expo ile |
| `mobile-data` | telefonda saklama, internetsiz kullanım, eşitleme |
| `mobile-backend` | sunucu, tablolar, giriş, bildirim gönderme |
| `mobile-native-developer` | Bluetooth, kendi cihazların, widget, sensörler |
| `mobile-payments` | mağaza üzerinden abonelik ve satın alma |
| `mobile-ai-engineer` | telefonda veya sunucuda yapay zekâ |
| `mobile-tester` | akışlar, yarıda kesilme, internetsiz kullanım |
| `mobile-performance` | açılış, listeler, pil, boyut |
| `mobile-publisher` | App Store ve Google Play |
| `mobile-growth` | insanlar neden kalıyor veya gidiyor, mağaza araması |
| `mobile-community` | yorumlar, paylaşımlar, deneme grubu |
| `mobile-video` | uygulamanın filmleri |

</details>

<details>
<summary><b>Masaüstü</b>, 20 ajan</summary>

| Ajan | Ne işe yarar |
| - | - |
| `desktop-art-director` | genel görünüm |
| `desktop-ux-designer` | pencereler, komutlar, menüler, kısayollar |
| `desktop-ui-designer` | site gibi değil, program gibi hissettiren pencereler |
| `desktop-writer` | komutlar, uyarılar, yardım metinleri |
| `desktop-artist-2d` | her boyutta program ikonu, tepsi, dosya türleri |
| `desktop-3d` | 3D model ve görünüm |
| `desktop-platform-engineer` | kurulum, Windows, macOS ve Linux derlemeleri |
| `desktop-developer` | programın kendisi, Tauri veya Electron ile |
| `desktop-frontend` | pencerenin içindeki büyük ekranlar |
| `desktop-data` | dosyalar, programın kendi dosya biçimi, yedek, eşitleme |
| `desktop-backend` | gerekiyorsa sunucu |
| `desktop-native-developer` | tepsi, genel kısayollar, cihazlar, saf Windows |
| `desktop-payments` | lisans anahtarı, deneme süresi, Microsoft Store |
| `desktop-ai-engineer` | bilgisayarda veya sunucuda yapay zekâ |
| `desktop-tester` | gerçek tıklamalar, dosyalar, güncelleme, kaldırma |
| `desktop-performance` | açılış, bellek, boştayken sessizlik, boyut |
| `desktop-publisher` | kurulum dosyası, imza, mağazalar, güncelleme |
| `desktop-growth` | ilk on dakika, çökmeler, kullanılan sürümler |
| `desktop-community` | destek, yenilikler, paylaşımlar |
| `desktop-video` | programın filmleri |

</details>

<details>
<summary><b>Akademik</b>, 23 ajan</summary>

Dersler, ödevler, makaleler ve tezler için. Önce Türkiye'deki üniversitelere göre yapıldı (YÖK, TR Dizin, DergiPark, TÜBİTAK, Türkçe APA 7), Avrupa ve Amerika için de çalışır. Her şey kişinin kendi bilgisayarındaki tek bir okul klasöründe durur.

| Ajan | Ne işe yarar |
| - | - |
| `academic-course-keeper` | okul klasörünü kurar; tarih, ödev ve hocanın sözünü unutmaz |
| `academic-transcriber` | ders kaydını bu bilgisayarda yazıya döker |
| `academic-note-maker` | ders notu ve özet |
| `academic-tutor` | anlatır, soru sorar, zamanı gelince tekrar ettirir |
| `academic-problem-solver` | soruları adım adım çözer, ikinci yoldan denetler |
| `academic-exam-maker` | hocanın tarzında deneme sınavı, puanlama, kartlar |
| `academic-planner` | çalışma planı, takvim |
| `academic-paper-reader` | bir makaleyi veya kitabı baştan sona okur, sayfa numarasıyla |
| `academic-literature` | YÖK Tez Merkezi, TR Dizin, DergiPark, sonra dünya |
| `academic-method` | araştırma sorusu, desen, örneklem, anket |
| `academic-data-analyst` | sayısal veriler ve testler |
| `academic-interview-analyst` | görüşmeler ve açık uçlu yanıtlar |
| `academic-ethics` | etik kurul, KVKK, izinler, benzerlik, yapay zekâ beyanı |
| `academic-writer` | kullanıcının kendi üslubuyla taslak yazar |
| `academic-editor` | metni düzeltir, üslubu korur |
| `academic-source-keeper` | her kaynağın gerçekten var olduğunu denetler; APA 7, Türkçe APA ve diğerleri |
| `academic-figure-maker` | baskıya uygun grafik ve çizimler |
| `academic-application-writer` | TÜBİTAK, burs, niyet mektubu, özgeçmiş |
| `academic-thesis-guide` | konudan savunmaya kadar tez |
| `academic-document-maker` | şablona uygun Word ve PDF |
| `academic-presenter` | sunum, konuşma notu, poster |
| `academic-journal-publisher` | dergi seçimi, hakemlere yanıt |
| `academic-examiner` | titiz bir hoca gibi denetler, düzeltmez |

</details>

<details>
<summary><b>Gömülü sistemler</b>, 16 ajan</summary>

Masandaki parçalarla başlar ve hangi kablonun nereye takılacağını resimlerle, adım adım söyler.

| Ajan | Ne işe yarar |
| - | - |
| `embedded-hardware-designer` | kart, parça ve pin seçimi, elindekilerden başlar |
| `embedded-wiring-guide` | hangi kablo nereye, her adımda resimle |
| `embedded-circuit-designer` | kendi devre kartın (KiCad) |
| `embedded-power-engineer` | pil, uyku, çökmeyen besleme |
| `embedded-interface-designer` | düğmeler, ışıklar, küçük ekranlar |
| `embedded-firmware-developer` | Arduino, ESP32, Pico programı |
| `embedded-linux-developer` | Raspberry Pi ile cihazlar |
| `embedded-driver-developer` | hazır kütüphanesi olmayan parçalar |
| `embedded-rtos-developer` | aynı anda birçok iş, zamanında |
| `embedded-connectivity` | Wi-Fi, Bluetooth, MQTT, LoRa, Matter |
| `embedded-control-engineer` | motorlar, robotlar, denetim döngüleri |
| `embedded-ai-engineer` | cihazın üstünde ses, hareket, görüntü tanıma |
| `embedded-backend` | Home Assistant, ölçümler, uyarılar |
| `embedded-platform-engineer` | araçlar, yükleme, uzaktan güncelleme |
| `embedded-tester` | bağlantıyı kodla karşılaştırır, fişi çeker, saatlerce çalıştırır |
| `embedded-publisher` | CE, küçük seri, kılavuz, açık proje |

</details>

<details>
<summary><b>Veri</b>, 20 ajan</summary>

Veriye sorulan sorular ve ürünün kendisi model ya da yapay zekâ olan işler için. Site veya uygulama içindeki sohbet o bölümün işidir.

| Ajan | Ne işe yarar |
| - | - |
| `data-planner` | soru, geçilecek eşik, yapay zekâ gerekli mi |
| `data-collector` | lisansıyla birlikte veri bulur |
| `data-engineer` | temizler, birleştirir, saklar |
| `data-annotator` | doğru yanıtlı örnekler |
| `data-analyst` | ne oldu, ne kadar, nerede |
| `data-statistician` | deneyler, şans mı gerçek mi, nedenler |
| `data-visual-designer` | grafikler ve panolar |
| `data-storyteller` | karar verdiren rapor |
| `data-ml-engineer` | tablolardan tahmin |
| `data-forecaster` | sırada ne var, aralığıyla |
| `data-deep-learner` | kendi sinir ağların |
| `data-vision-engineer` | görüntü, nesne, belge tanıma |
| `data-audio-engineer` | konuşma ve sesler |
| `data-llm-engineer` | dil modellerinin kendisi, kendi bilgisayarında da |
| `data-ai-engineer` | asistanlar, ajanlar, belgelerden yanıt |
| `data-mlops-engineer` | modeli her gün doğru tutar |
| `data-performance` | daha hızlı, küçük, ucuz |
| `data-tester` | yeniden hesaplar, sızıntı arar, zor durumları dener |
| `data-model-auditor` | adalet, gizlilik, AB yapay zekâ yasası gibi yükümlülükler |
| `data-publisher` | Hugging Face, Kaggle, deneme sayfası |

</details>

<details>
<summary><b>Baskı</b>, 15 ajan</summary>

Makaradan plastik eriten yazıcılar (FDM) için. Ölçüleri tek tek ister, önce küçük bir deneme parçası yapar, biten dosyayı yeniden ölçer.

| Ajan | Ne işe yarar |
| - | - |
| `print-planner` | parçalar, malzeme, süre, yazıcının sayfası |
| `print-measurer` | gerçek nesneden tam ölçü |
| `print-material-engineer` | hangi plastik, dayanır mı |
| `print-art-director` | figür, takım ve ürünlerin görünüşü |
| `print-designer` | ölçüsüne oturan parçalar |
| `print-mechanism-designer` | menteşe, vida dişi, dişli, geçme |
| `print-board-game-designer` | kutu içi, tepsi, taş, kendi oyunun |
| `print-sculptor` | figürler ve serbest biçimler (Blender) |
| `print-mesh-engineer` | hazır model bulur, onarır, böler |
| `print-slicer` | yazıcının dosyası (OrcaSlicer) |
| `print-machine-engineer` | yazıcının kendisi: bakım, ayar |
| `print-troubleshooter` | kötü çıkan baskı |
| `print-finisher` | zımpara, yapıştırma, boya, montaj |
| `print-tester` | ölçü, uyum, dilimlenmiş dosya |
| `print-publisher` | Printables, MakerWorld, satış |

</details>

## Klasörler

| Klasör veya dosya | İçinde ne var |
| - | - |
| `brain.md` | beynin kuralları |
| `agents/core`, `agents/game`, `agents/web`, `agents/mobile`, `agents/desktop`, `agents/academic`, `agents/embedded`, `agents/data`, `agents/print` | her ajan bir dosya |
| `skills/` | kendi beş skill'imiz: `kickoff`, `studio` ve ajanların ortak kuralları |
| `library/` | başkalarının hazır skill'leri. Raf (`<alan>.md`) o alana uyanları listeler |
| `system/` | yardımcılar: skill güncelleme, durum satırı, site taraması, Krita ve Blender'ı açma, bir projeyi bir servise bağlama, bekçi, ses kaydını yazıya dökme |
| `rules/studio.md` | hız, duraklar, denetim |
| `docs/` | kit nedir, nasıl kurulu, kararlar, son durum |
| `tests/` | `check.mjs` parçalar birbirine uyuyor mu, `private.mjs` içlerinde kişisel bir şey var mı, `guard.mjs` bekçi sözünü tutuyor mu diye bakar |
| [INSTALL.md](INSTALL.md) | ne kurulur, güncelleme, bekçi, kaldırma |
| [MCP.md](MCP.md) | Blender, Godot, Krita gibi programlara, kartlara, not defterlerine (Jupyter, Colab) ve web servislerine bağlantılar. Hepsi isteğe bağlı |
| [CLAUDE.md](CLAUDE.md) | kitin kendisini değiştirmenin kuralları |
| [CREDITS.md](CREDITS.md), [library/SOURCES.md](library/SOURCES.md) | kimin emeği |

## Yardım

Bir şey bozuk veya anlaşılmıyorsa ya da kütüphanedeki bir skill seninse ve değişmesini veya çıkarılmasını istiyorsan: [issue aç](https://github.com/erenisci/agent-kit/issues/new/choose). Güvenlik açığını [gizli olarak bildir](.github/SECURITY.md). Yardım etmek istersen en çok neye ihtiyaç olduğu ve bir değişikliğin nasıl sınanacağı [CONTRIBUTING.md](CONTRIBUTING.md) içinde (İngilizce). Bu kite bir kişi bakıyor, bu yüzden pull request yazmadan önce lütfen issue aç.

## Kimin emeği

Ajan metinleri bizim, büyük açık koleksiyonlar okunduktan sonra yazıldı: [CREDITS.md](CREDITS.md). 427 skill'in 388'i olduğu gibi alındı, bunların on ikisinden bazı dosyalar çıkarıldı. 34'ünü biz değiştirdik veya başkalarının metinlerinden derledik, beşi bizim. Her klasör yazarına ait ve lisansını taşır. Beşinin lisans dosyası yok: yazarları MIT olduğunu belirtiyor, adları [library/NOTICES.md](library/NOTICES.md) içinde.

**Lisans.** Kendi metinlerimiz ve programlarımız [MIT](LICENSE). `library/skills` içindeki skill'ler bunun **dışında**: yazarlarının lisansını taşırlar, bazıları GPL veya CC BY-SA'dır, bazı resim, logo ve kod dosyalarının da ayrı lisansı vardır. Oradan bir ürüne bir şey almadan önce [library/NOTICES.md](library/NOTICES.md) dosyasını oku.

**Dürüst kullan.** Akademik ajanlar taslak hazırlar ve çalışmana yardım eder: okulunun yapay zekâ kurallarına uy, istenen yerde bu yardımı belirt. İnsanları yalnızca izinleriyle kaydet ve yazıya dök. Web taraması kendi bilgisayarın dışındaki her adresi reddeder: yalnızca kendi yazılımında kullan. Cihazlar ve baskılar insana zarar verebilir: hiçbir ajan şebeke gerilimi veya insan taşıyan parçalar için yönerge vermez, 3D yazıcıyı hiçbir ajan başlatmaz.

Anthropic ile bağlantılı değildir, onun desteği veya onayı yoktur. Claude ve Claude Code, Anthropic'in ticari markalarıdır. Klasör adının ilk bölümü kimin işinin alındığını söyler, bu kiti kimin desteklediğini değil. Bütün adlar ve logolar sahiplerine aittir; hiçbiri ortak ya da sponsor değildir.
