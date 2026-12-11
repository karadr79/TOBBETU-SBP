# TOBB ETÜ Sigara Bırakma Polikliniği — Kayıt, Karar Destek ve Araştırma Uygulaması

**TOBB ETÜ Tıp Fakültesi · Göğüs Hastalıkları Anabilim Dalı · Sigara Bırakma Polikliniği**
Sorumlu hekim: Doç. Dr. Bilge YILMAZ KARA

Uygulama sigara bırakma polikliniğinde hasta kaydı, ilk değerlendirme, kişiye özel farmakoterapi önerisi, izlem, ilaç verilişi ve akademik analiz için hazırlanmıştır. Klinik içerik şu kaynaklara dayanır: T.C. Sağlık Bakanlığı *Tütün Ürünleri ve Nikotin Bağımlılığı Tedavisi El Kitabı* (2026), kurumun ilaç karşılaştırma tablosu (kontrendikasyon, etkileşim, uyarılar), SBP kurallar ve kısıtlamalar belgesi (02.11.2026), SBP form şablonları ve TİTCK kısa ürün bilgileri. Uygulama **karar destek aracıdır; nihai karar hekime aittir.**

- **Çevrimdışı çalışır.** İlk açılıştan sonra internet bağlantısı gerekmez.
- **Kurulabilir (PWA).** Bilgisayara, tablete ve telefona uygulama olarak eklenebilir.
- **Veriler cihazda kalır.** Sunucu yoktur; kayıtlar tarayıcının yerel veritabanında (IndexedDB) saklanır.

## Modüller

| Modül | İçerik |
|---|---|
| Pano | Bugünkü, geciken ve 7 gün içindeki kontroller; aylık başvuru; 1/3/6/12. ay CO doğrulamalı bırakma oranı; 12. ay başarısının eylem planı hedefiyle (%42) karşılaştırılması |
| İlk değerlendirme | Tütün öyküsü ve paket-yıl; önceki girişimler (yarar gören, yetersiz yanıt, tolere edilemeyen ilaç); bırakma isteği, önem ve güven cetvelleri; değişim evresi; Fagerström testi, HSI; E/H/B güvenlik soruları; klinik durumlar; 38 ilaçlık etkileşim kataloğu; muayene, BKİ, CO, eGFR (CKD-EPI 2021), spirometri |
| Karar desteği | İlaç bazında uygunluk (kontrendike, önerilmez, veri yetersiz, dikkat, kullanılabilir) ve gerekçesi; etkileşim matrisi; sigarayı bırakmanın CYP1A2 üzerinden ilaç düzeylerine etkisi; sıralı rejim önerisi (vareniklin, kombine NRT, sitizin, bant, bupropion, kısa etkili NRT, kombinasyonlar); evreye göre davranışsal yaklaşım (5A, 5R, motivasyonel görüşme); hastaya özgü doz şeması |
| Plan | Hekim seçimi, motor önerisiyle uyum (araştırma değişkeni), doz, gerekçe taslağı, bırakma tarihi, izlem takvimi (1., 2., 4. hafta; 3., 6., 12. ay), onam |
| İzlem | Russell standardına uygun kayıt (bırakmadan beri içim, son 7 gün, CO), yoksunluk belirtileri ve yönetim önerileri, yan etkiler ve ciddi yan etki uyarısı |
| İlaç verilişi | HSYS kurallarının denetimi ve en erken veriliş tarihi: yılda 1 çeşit tablet ilaç + 12 kutu bant; 3 kutu Dupons, 2 kutu Qsmok, 1 kutu Nikitabs; kutular arası 20 gün; bantta kutu × 5 gün; ilaç değişikliğinde 20.–25. gün penceresi |
| HSYS aktarımı | HSYS ilk muayene ve kontrol formu sırasıyla alanlar; tek tıkla kopyalama; HSYS işlem durumu; HSYS giriş özeti PDF |
| Analiz | Akış şeması, Tablo 1 (Kruskal–Wallis, Fisher, ki-kare), sonlanımlar (7 gün PPA ve sürekli abstinans; beyan ve CO doğrulamalı; İTT ve yalnız izlenenler; Wilson %95 GA), tedaviye göre karşılaştırma, Kaplan–Meier + log-rank, yan etkiler, yöntem metni taslağı |
| Kılavuz | İlaç uygunluk matrisi, etkileşimler, doz şemaları, 5A/5R/motivasyonel görüşme, yoksunluk yönetimi, HSYS kuralları, kaynaklar, kısaltmalar |

### Çıktılar

- **PDF:** hasta dosyası, karar destek raporu, hasta bilgilendirme ve bırakma planı (sade dil), HSYS giriş özeti, analiz raporu (tablolar ve Kaplan–Meier şekli)
- **Excel (.xlsx):** kimlikli hasta listesi, takma adlı araştırma veri seti (161 değişken), değişken sözlüğü, Tablo 1, sonlanımlar, Kaplan–Meier tablosu, izlemler, ilaç verilişleri, yan etkiler, yöntem
- **CSV:** SPSS, R ve Stata için UTF-8 veri seti

## HSYS entegrasyonu hakkında

HSYS'nin (hsys2.saglik.gov.tr) kurum dışına açık bir web servisi bulunmadığından uygulama HSYS'ye otomatik veri gönderemez. Bunun yerine HSYS ekran sırasına göre kopyalama sayfası, HSYS kurallarını önceden denetleyen ilaç verilişi ekranı ve HSYS'den alınan Excel/CSV hasta listesinin içe aktarılması sağlanmıştır. Resmî bir web servisi açılırsa veri yapısı bu entegrasyona hazırdır; başvuru kurumun bilgi işlem birimi üzerinden Bakanlık Yazılım Destek'e yapılabilir.

## GitHub Pages ile yayımlama

1. GitHub'da yeni bir depo açın (örn. `TOBBETU-SBP`).
2. Bu klasördeki tüm dosyaları depoya yükleyin (**Add file › Upload files**).
3. **Settings › Pages:** *Deploy from a branch*, *main / (root)*.
4. Uygulama birkaç dakika içinde `https://<kullanici>.github.io/TOBBETU-SBP/` adresinde yayında olur.

Çevrimdışı çalışma ve kurulum HTTPS üzerinden açıldığında etkinleşir. Güncelleme yayımlarken `sw.js` içindeki `VERSION` değerini artırın.

| Cihaz | Kurulum |
|---|---|
| Bilgisayar (Chrome / Edge) | Adres çubuğundaki yükle simgesi ya da uygulamadaki **Uygulamayı yükle** |
| Android (Chrome) | Menü › **Uygulamayı yükle** |
| iPhone / iPad (Safari) | Paylaş › **Ana Ekrana Ekle** |

## Veri güvenliği (KVKK)

- Hasta verileri yalnız kullanılan cihazın tarayıcısında tutulur; uygulama ağ üzerinden veri göndermez.
- **Ayarlar › Tam yedek al** ile düzenli JSON yedeği alın. Yedek şifrelenmemiştir; kurumun güvenli alanında saklayın.
- İsteğe bağlı PIN kilidi açılışta ve 10 dakika işlem yapılmadığında uygulamayı kilitler (veriyi şifrelemez).
- Araştırma veri seti takma ad (çalışma kodu) kullanır; "yalnız araştırma onamı olanlar" süzgeci vardır. Etik kurul onayı ayrıca gereklidir.

## Örnek veri

**Ayarlar › Örnek vakaları yükle** karar destek motorunu denemek için 7 kurgusal klinik senaryo ekler (dosya no VAKA-1…7): epilepsi, gebelik, hemodiyaliz, şizofreni + klozapin, yakın MI, başarısız girişimli ağır içici, kararsız hasta. Her vakanın "Ayrıntı" notunda beklenen yaklaşım yazılıdır.

**Ayarlar › Örnek veri yükle** 48 kurgusal hasta oluşturur (analiz ve raporları denemek için). **Örnek verileri sil** her ikisini tek seferde kaldırır.

## Sürüm notları

**1.5.1** (hastaya verilen belgeler)
- Hastaya verilen belgelerden (hasta bilgilendirme, takip çizelgesi, ilaç karşılaştırma kartı) hekime yönelik içerik çıkarıldı: değişim evresi, görüşme tekniği, motor gerekçesi, HSYS ilaç verme kuralları, klinik doz notları (eGFR, KÜB, idame), kısaltmalar.
- Hasta bilgilendirmede hekimin plan metni yerine tarihli, sade doz tablosu; değişim evresine göre sade dille "Sıradaki adımınız" bölümü. Onaylanmamış planda taslak filigranı.
- TOBB ETÜ kurum logosu: üst başlıkta, kenar menüde, PIN kilit ekranında ve tüm PDF başlıklarında (Ayarlar'dan farklı logo yüklenebilir). Uygulama simgesi değişmedi.
- Hekim belgeleri (hasta dosyası, karar destek raporu, HSYS özeti) her sayfada "HEKİM İÇİNDİR · HASTAYA VERİLMEZ" ibaresi taşır; düğmelerde "(hekim)" etiketi.

**1.5.0** (veri tamlığı, onay kilidi, muayene notu)
- Zorunlu alan tamlığı: her hasta için "Veri %N" göstergesi (başlıkta ve Hastalar listesinde), eksik alan listesi ve "Git" ile ilgili alana gitme; formlarda zorunlu alan yıldızı ve bölüm başına eksik sayısı; listede "Eksik verisi olanlar" süzgeci. Ölçüt: El Kitabı ilk değerlendirme veri seti ve Russell standardı (4. hafta, 6. ve 12. ayda soluk CO); yalnız tarihi bir haftadan fazla geçmiş izlem noktaları sayılır.
- Onaydan sonra kilit: onaylanan tedavi planı düzenlemeye kapanır; değişiklik için gerekçe yazılarak kilit açılır, düzeltme kaydı tutulur ve plan yeniden onay ister. Onaylanmamış planlı PDF'lerde (hasta dosyası, karar özeti, takip çizelgesi) "TASLAK" filigranı ve uyarı.
- Muayene notu taslağı: ilk muayene veya son kontrol için yapılandırılmış veriden kimlik bilgisi içermeyen, kopyalanabilir not (hasta başlığında ve HSYS sekmesinde).

**1.4.4** (alt çubuk)
- Telefonda alt çubukta Kontroller yerine Kılavuz; Kontroller Diğer paneline taşındı (Pano, Hastalar, Yeni hasta, Kılavuz, Diğer).

**1.4.3** (gezinme)
- Bilgisayar ve tablette sol menü, üstteki "Menüyü daralt" düğmesiyle yalnız simgelerden oluşan dar bir sütuna iner; tercih cihazda hatırlanır. Tablette ilk açılışta dar gelir; dar menüde simgenin üzerine gelince bölüm adı görünür.
- Telefonda alt gezinme çubuğu: Pano, Hastalar, ortada yükseltilmiş "Yeni hasta" düğmesi, Kontroller ve Diğer. Diğer paneli Kılavuz, Analiz, Doğrulama ve Ayarlar'ı açar. Çalışma kipinde çubuk Doğrulama, Kılavuz ve Diğer'e iner.
- Yüzen "Yeni hasta" düğmesi kaldırıldı (alt çubuğa taşındı); bildirimler ve güncelleme çubuğu alt çubuğun üstünde durur; iPhone alt boşluğuna uyum.

**1.4.2** (sık kullanılanlar)
- Panoda Kılavuz kartının yanına "Sık kullanılanlar" kartı: sayfa başlığındaki yıldızla hasta, kılavuz bölümü (ör. Doz şemaları) ya da sayfa eklenir; karttan açılır ve × ile çıkarılır (en çok 12). Boşken sık açılan sayfalardan veya kılavuzun dozlar, etkileşimler ve HSYS bölümlerinden öneri sunar.
- Liste yalnız bu cihazda tutulur; hasta için yalnız kayıt kimliği saklanır, ad saklanmaz (ad, kayıtlar açıldığında gösterilir).
- Karşılama alanındaki ve sol menünün üstündeki "Yeni hasta kaydı" düğmeleri kaldırıldı; vurgulu kart, Hastalar sayfasındaki düğme ve telefonda yüzen düğme duruyor.

**1.4.1** (görsel düzenleme)
- Yeni hasta kaydı öne çıkarıldı: panoda karşılama alanında büyük "Yeni hasta kaydı" düğmesi, iki sütun genişliğinde vurgulu kart (dönen renkli kenarlık), sol menünün en üstünde ayrı düğme, telefonda pano, hastalar ve kontroller sayfalarında yüzen düğme.
- Renkli kenarlıklar: hızlı erişim kartları ve istatistik kartları kendi renkleriyle; kart başlıklarında renk işareti; üzerine gelince renkli kenar.
- Yeni hasta sayfasında adım göstergesi (Kimlik → İlk değerlendirme → Tedavi planı) ve hareketli üst kenar.
- Hareketler hafif tutuldu ve cihazda "hareketi azalt" açıksa tümü kapanır; düğme yazılarında kontrast WCAG AA (≥4.5:1).

**1.4.0** (hasta takip çizelgeleri)
- Hasta takip çizelgesi (ekran ve PDF): seçilen ilaca göre tarihli doz takvimi, her doz için işaret kutusu, vurgulu bırakma günü, kutu/reçete planı, kullanım notları, yan etkiler ve ne zaman doktora başvurulacağı. Dupons, Nicorette bant ve Nikitabs kâğıt tablolarından uyarlandı; Qsmok için de eklendi. Kombine tedavide her ilaç ayrı sayfada, kısa etkili NRT ayrı bölümde.
- Tarihler bırakma gününden hesaplanır (sabit yıl yok): vareniklin ve bupropion bırakmadan 7 gün önce, sitizin 4 gün önce başlar (bırakma 8. ve 5. gün); bant bırakma günü başlar. Başlangıç tarihi değiştirilebilir; bırakma günü şemanın dışına düşerse (vareniklin 8.–14., bupropion 7.–14., sitizin ≤5. gün) uyarı verilir. Başlangıç tarihi geçmişse de uyarı verilir.
- Bant şeması seçilebilir: 4 hf 25 + 8 hf 15 mg (SBP/HSYS, varsayılan), 8 hf 25 + 4 hf 15 mg, 8 hf 25 + 2 hf 15 + 2 hf 10 mg, ≤10 sigara için 15 → 10 mg ya da 12 hf 15 mg. Sitizin saatleri uyanma saatine göre; bupropion süresi 7–12 hafta.
- Kutu planı HSYS kurallarına göre: Dupons 3 kutu (28 günlük başlangıç paketi + 2 devam paketi), Nikitabs 1 kutu (ilk 20 günde 91 tablet, son 5 günde kalan 9), bant 3 veriliş × 4 kutu; sonraki verilişin en erken ve en geç tarihi.
- Kâğıt tablolardaki düzeltmeler: bant tablosundan tablet notu çıkarıldı, bant kuralları eklendi; ruh hali uyarısı ilaca göre ayrıldı ("ilacı kesip başvurun" yalnız vareniklin ve bupropionda; garip rüyalar tek başına kesme nedeni değil); sitizinde "ağır nikotin zehirlenmesi" yerine "yan etkiler artabilir"; "hareket kilo alımını engeller" yerine "sınırlamaya yardımcı olur"; bant tablosundaki 8+4 şeması SBP protokolüyle (4+8) çelişiyordu, şema seçilebilir yapıldı ve 10 mg basamağı eklendi.
- Hasta bilgilendirme PDF'indeki genel "ilacı bırakın" uyarısı ilaca özgü uyarılarla değiştirildi.
- İzlemde ilaç uyumu (takip çizelgesine göre ≥%80, %50–79, <%50, kullanmıyor); Excel İzlemler sayfasında ve analiz veri setinde (ilac_uyumu_80).
- Özet kartında "Hastaya verilecekler" düğmeleri: takip çizelgesi, bilgilendirme, ilaç karşılaştırma.

**1.3.0** (uzman uyumu çalışmasına hazırlık)
- Doğrulama › Hazırlık sekmesi.
- Çalışma kipi: açıkken uzman kararını kaydettikten sonra motor önerisini görmez; Sonuçlar, puan dışa aktarma, hasta dosyaları, karar ekranları, Pano, Kontroller ve Analiz kapanır (Kılavuz ve Ayarlar açık). Kipin açılış ve kapanış zamanları kaydedilir; kipte alınan değerlendirmeler işaretlenir ve Sonuçlar'da ayrıca süzülebilir.
- Kimliksiz çalışma kopyası: değerlendirme cihazına yüklenecek, isteğe bağlı parolayla şifreli dosya. Kimlik ve iletişim bilgileri, serbest metinler, tedavi planı, izlem kayıtları ve ilk değerlendirmeden sonraki ilaç verme kayıtları çıkarılır; tarihler hasta başına rastgele (en çok 60 gün) kaydırılır, doğum tarihi yerine ilk değerlendirmedeki yaşı koruyan yapay tarih yazılır. Varsayılan olarak yalnız araştırma onamı alınmış hastalar alınır. Kopya Ayarlar › Yedekten geri yükle ile açılır, cihazdaki hasta kayıtlarının yerine geçer, değerlendirme puanlarını korur ve çalışma kipini açar.
- Doğrulamada motor, ilk değerlendirme günündeki bilgiyle çalıştırılır (o güne kadar verilen ilaçlar; sonradan verilenler ve bugünün tarihi hesaba katılmaz). Önceden motor, değerlendirmenin yapıldığı günkü ilaç kayıtlarına göre çalışıyordu; hastaya sonradan verilen tablet ilaç sıralamayı değiştirebiliyordu.

**1.2.0**
- Cihazda şifreleme (isteğe bağlı): kayıtlar AES-GCM 256 ile, paroladan PBKDF2 (600.000 tekrar) ile türetilen anahtarla saklanır; açılışta parola sorulur. Parola unutulursa veri kurtarılamaz; açmadan önce yedek alma adımı ve uyarı vardır. Şifreli yedek dosyası.
- Kontroller: geciken hastalar için arama listesi (Ara, hazır mesaj, ulaşıldı/ulaşılamadı kaydı, 3 başarısız denemede "izlem dışı say") ve yaklaşan kontroller için takvim dosyası (.ics; yalnız çalışma kodu içerir). Mesaj şablonu Ayarlar'dan düzenlenir.
- İzlemde "Uzaktan görüşme (video)" türü; telefon ve uzaktan izlemde CO ve kimlik doğrulama notu. Planda izlem şekli.
- Tüm ilaçlar önerilmez/kontrendike olduğunda (gebelik, adolesan vb.) motor önerisi "Yalnız davranışsal destek"; MOTOR ÖNERİSİ rozeti yalnız gerçek öneride.
- Adolesan (12–17 yaş) akışı: veli onamı, ergenle yalnız görüşme, psikososyal destek ve risk alanları; onam alınmadan plan onayında uyarı.
- Hastaya gösterilecek ilaç karşılaştırma kartı (sade dil; ekranda ve yatay PDF).
- Uzman uyumu doğrulaması: kör uzman değerlendirmesi, motor–uzman uyumu (birebir ve kabul edilebilir uyum, Cohen κ), uzmanlar arası uyum (Fleiss κ), alt gruplar, karışıklık matrisi, ayrışan vakalar, Excel ve puan dosyası birleştirme.
- Hasta kimliğinden "Çalışma / etik kurul karar no" alanı kaldırıldı.

**1.1.4** — El Kitabı uyumu (s.55): gebelikte, emzirmede, gebelik dışlanmamışken ve yaygın deri hastalığında (psoriazis, ürtiker) NRT "Önerilmez"; gebelikte yoğun danışmanlıkla bırakamayanda danışmanlıkla birlikte hekim kararıyla seçilebilir notu eklendi. Emzirmede vareniklin ve bupropion da önerilmez (El Kitabı); gebelik ve emzirmede sıralamada NRT, vareniklin/bupropion/sitizinin önünde kalır.

**1.1.3** — Güncelleme sırasında yeni sürüm dosyaları tarayıcı önbelleği atlanarak indirilir (yayından sonraki ilk dakikalarda eski sürümün kalması önlendi).

**1.1.2** — Kombine tedavi kartlarında aynı gerekçenin iki kez görünmesi düzeltildi.

**1.1.1**
- Bupropion, nöroleptik/antipsikotik kullanımında kontrendike (El Kitabı 01.12.2026).
- Yakın ağır kardiyak olay (yakın MI/AKS, unstabil anjina) ve ciddi aritmide NRT "önerilmez" (El Kitabı); yalnız kardiyoloji onayıyla hekim kararı.

**1.1.0**
- Tarih hesapları yerel saate göre yapılır (Türkiye saatinde izlem takvimi ve SBP en erken veriliş tarihi 1 gün erken çıkıyordu).
- Son dönem böbrek hastalığı / diyaliz ayrı koşul (eGFR <15'te otomatik): NRT öncelikli; vareniklin önerilmez, kaçınılmazsa en çok 0,5 mg/gün.
- Güvenlik sorusuna "Evet" verilip ilgili hastalık seçilmemişse (nöbet, gebelik) motor ihtiyatlı davranır ve uyarı verir; antiepileptik kullanımında epilepsi sorgulatılır.
- Gebelik/emzirmede önce psikososyal destek vurgusu; El Kitabı'na göre tüm ilaçlar önerilmez, hekim NRT'ye karar verirse aralıklı kısa etkili form öne alınır.
- ≥65 yaşta sitizin "önerilmez" (El Kitabı 01.12.2026, sitizin bölümü).
- T.C. kimlik numarasında algoritma denetimi.
- Telefonda hasta listesi kart görünümünde.
- Tablo 1'de p değerleri yalnız tedavi grupları arasında hesaplanır ("Plan yok" teste girmez).
- Örnek veride farkındalık öncesi hastaya ilaç planı atanmaz; grafik ekseninde tekrarlanan etiketler giderildi.

> Tek dosyalık paket: CSS ve JavaScript `index.html` içine gömülüdür. Üçüncü taraf bileşenler: jsPDF ve jsPDF-AutoTable (MIT), Open Sans (SIL OFL 1.1), Lucide simgeleri (ISC), Healthicons (CC0).
