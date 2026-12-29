# agent-kit

*English: [README.md](README.md)*

Claude Code ajanlarından kurulu küçük bir stüdyo. Fikrini tek cümleyle söylersin. Ekip fikrin neye ihtiyacı olduğunu bulur, sana gösterir, görebileceğin veya oynayabileceğin adımlarla yapar ve denetler. Sen evet, hayır ya da neyi beğenmediğini söylersin.

**67 ajan, 33 rafta 250 hazır skill, 5 kendi skill'imiz.** Bir kez kurulur, her projede çalışır.

## Nasıl kullanılır

Projenin klasöründe bir terminal aç, `claude` yaz, fikrini anlat. Ajan adı bilmen gerekmez.

| Ne yazarsın | Ne olur |
| - | - |
| fikrini, kendi cümlelerinle | beyin kimin çalışacağını seçer |
| `/kickoff` | önce hız, duraklar, denetim ve dil sorulur |
| `/studio` | ajanların nasıl çalıştığını gösterir veya değiştirir |
| "güncel miyiz?" | `upgrader` yeni sürümlere bakar, önerir |
| "aynı anda", "sırayla", "yavaş yavaş" | yalnızca o iş için hız değişir |
| "adım adım göster", "sen hallet", "denetimsiz" | yalnızca o iş için duraklar ve denetim değişir |

Bu klasörde bir şey değişirse:

```
node install.mjs          # bilgisayara kurar
node tests/check.mjs      # "Nothing broken." demeli
```

Sonra Claude Code'u kapatıp aç. Açık kalan oturum yeni ajanları görmez.

## Ekip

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
    ├── OYUN STÜDYOSU, yalnızca oyunlarda (20)
    │   ├── Tasarım      game-designer, game-level-designer, game-balance-designer, game-storyteller
    │   ├── Sanat        game-art-director, game-artist-2d, game-modeler-3d, game-animator,
    │   │                game-technical-artist, game-ui-designer
    │   ├── Kod          game-programmer, game-engine-programmer, game-npc-ai, game-network-programmer
    │   ├── Ses          game-sound-designer
    │   ├── Kalite       game-tester, game-performance
    │   └── Yayın        game-publisher, game-community, game-trailer
    │
    ├── WEB STÜDYOSU, siteler ve web uygulamaları için (22)
    │   ├── Tasarım      web-art-director, web-ux-designer, web-ui-designer, web-writer,
    │   │                web-artist-2d, web-motion
    │   ├── 3D           web-artist-3d, web-3d-developer
    │   ├── Kod          web-platform-engineer, web-frontend, web-backend, web-database,
    │   │                web-payments, web-cms, web-ai-engineer
    │   ├── Kalite       web-tester, web-performance
    │   └── Yayın        web-publisher, web-seo, web-growth, web-community, web-video
    │
    └── MOBİL STÜDYO, iPhone ve Android uygulamaları için (8)
        ├── Tasarım      mobile-ui-designer
        ├── Kod          mobile-developer, mobile-native-developer, mobile-payments
        ├── Kalite       mobile-tester, mobile-performance
        └── Yayın        mobile-publisher, mobile-growth
```

### Temel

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
| `github-manager` | GitHub'daki her şey |
| `translator` | anlamına göre çeviri |
| `upgrader` | proje, skill, program ve model sürümleri |

### Oyun stüdyosu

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

### Web stüdyosu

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

### Mobil stüdyo

| Ajan | Ne işe yarar |
| - | - |
| `mobile-ui-designer` | telefona ait hissettiren ekranlar |
| `mobile-developer` | uygulamanın kendisi, Expo ile |
| `mobile-native-developer` | Bluetooth, kendi cihazların, widget, sensörler |
| `mobile-payments` | mağaza üzerinden abonelik ve satın alma |
| `mobile-tester` | akışlar, yarıda kesilme, internetsiz kullanım |
| `mobile-performance` | açılış, listeler, pil, boyut |
| `mobile-publisher` | App Store ve Google Play |
| `mobile-growth` | insanlar neden kalıyor veya gidiyor, mağaza araması |

Genel görünüm, akışlar, metin, çizim, sunucu ve tablolar web stüdyosundan gelir.

Bütün stüdyolar birlikte kurulur ve bir proje ikisini de kullanabilir: site isteyen bir oyun, sitesi için web stüdyosunu açar. Beyin yalnızca işe gereken ajanları çağırır, küçük bir siteyi kendisi yapar.

Stüdyosu olmayan bir alanda, örneğin elektronikte, beyin temel ajanlar ve raflarla işi kendisi yapar.

## Bir iş nasıl ilerler

1. **Anlar.** En fazla bir soru sorar.
2. **Araştırır**, bilinmeyen bir şey varsa.
3. **İlk evetin:** ne yapılacak, kim yapacak, hangi sırayla.
4. **Çalışır**, görebileceğin küçük adımlarla.
5. **Denetler**, işi yapmamış biri.
6. **İkinci evetin**, ya da neyi beğenmediğin.

Ajanlar birbirini ve sohbeti görmez, her birine işi beyin yazar. Bir ajan önce kendinden önceki ajana, sonra beyne soru sorabilir. Sana yalnızca beyin sorar.

**Sen evet demeden asla:** yayınlamak, göndermek, para harcamak, silmek, kurmak.

**GitHub'a bir şey gitmeden önce** projeye bir bekçi takılabilir: içinde gizli anahtar ya da kişisel bilgi olan her commit'i durdurur. Nasıl takılacağı `INSTALL.md` içinde.

## Klasörler

| Klasör veya dosya | İçinde ne var |
| - | - |
| `brain.md` | beynin kuralları |
| `agents/core`, `agents/game`, `agents/web`, `agents/mobile` | her ajan bir dosya |
| `skills/` | kendi beş skill'imiz: `kickoff`, `studio` ve ajanların ortak kuralları |
| `library/` | başkalarının hazır skill'leri. Raf (`<alan>.md`) o alana uyanları listeler |
| `system/` | yardımcılar: skill güncelleme, durum satırı, site taraması, Krita ve Blender'ı açma, bir projeyi bir servise bağlama |
| `rules/studio.md` | hız, duraklar, denetim |
| `docs/` | kit nedir, nasıl kurulu, kararlar, son durum |
| `tests/check.mjs` | parçalar birbirine uyuyor mu |
| [INSTALL.md](INSTALL.md), [MCP.md](MCP.md) | kurulum, program bağlantıları |
| [CREDITS.md](CREDITS.md), `library/SOURCES.md` | kimin emeği |

## Ne kadar iyi?

26 Aralık 2026 durumu. Temeldeki ve oyun stüdyosundaki her ajana bir kez, bir iki kısa soru soruldu.

- Hepsi geçti, aynı gün eklenen `defender` dahil.
- Temeldeki 15 ajan düz Claude ile kıyaslandı: 5'i daha iyi (`architect`, `lawyer`, `market-strategist`, `naming-strategist`, `research-practice`), 10'u aynı, çoğu 2-4 kat pahalı. Oyun stüdyosu kıyaslanmadı.
- 29 Aralık 2026'da yazılan web stüdyosu henüz sınanmadı.
- Yani küçük ve net işleri beynin tek başına yapması daha iyi. Ajanlar uzun işler, özel programlar ve ikinci bir göz için.

## Kimin emeği

Ajan metinleri bizim, büyük açık koleksiyonlar okunduktan sonra yazıldı. 250 skill'in 234'ü olduğu gibi alındı, 16'sını biz değiştirdik. Her klasör yazarına ait ve lisansını taşır. Lisans dosyası olmayan birkaçını kontrol ve `library/SOURCES.md` adıyla söyler.
