// Global değişken - disclaimer sonrası hangi sayfaya gideceğimizi tutar
let targetPage = '';

// Sayfa gösterme fonksiyonu
function showPage(pageId) {
    document.querySelectorAll('.page-section').forEach(section => {
        section.classList.remove('active');
    });
    const selectedPage = document.getElementById(pageId);
    if (selectedPage) {
        selectedPage.classList.add('active');
    }
}

// Modal açma/kapatma fonksiyonu
function showDisclaimerModal(page) {
    targetPage = page;
    const modal = document.getElementById('disclaimerModal');
    modal.classList.add('active');

    const checkbox = document.getElementById('disclaimerCheckbox');
    checkbox.checked = false;

    toggleContinueButton();
}

// Continue butonunu aktif/pasif yapma
function toggleContinueButton() {
    const checkbox = document.getElementById('disclaimerCheckbox');
    const button = document.getElementById('continueButton');

    if (!checkbox || !button) return;

    button.disabled = !checkbox.checked;

    if (checkbox.checked) {
        button.classList.add('enabled');
    } else {
        button.classList.remove('enabled');
    }
}

// Devam et butonu işlevi
function continueToProcess() {
    const checkbox = document.getElementById('disclaimerCheckbox');
    if (checkbox && checkbox.checked) {
        const modal = document.getElementById('disclaimerModal');
        modal.classList.remove('active');
        if (targetPage) {
            showPage(targetPage);
        }
    }
}

// İlçe ve mahkeme seçimlerini ayarlama fonksiyonu
function setupCourtForm(ilSelectId, ilceSelectId, mahkemeInputId) {
    const ilSelect = document.getElementById(ilSelectId);
    const ilceSelect = document.getElementById(ilceSelectId);
    const mahkemeInput = document.getElementById(mahkemeInputId);

    if (!ilSelect || !ilceSelect || !mahkemeInput) return;

    const ilceler = {
        istanbul: ['Kadıköy', 'Beşiktaş', 'Üsküdar', 'Şişli'],
        ankara: ['Çankaya', 'Keçiören', 'Mamak', 'Yenimahalle'],
        izmir: ['Konak', 'Karşıyaka', 'Bornova', 'Buca']
    };

    ilSelect.addEventListener('change', () => {
        ilceSelect.innerHTML = '<option value="">İlçe seçiniz</option>';
        const secilenIl = ilSelect.value;
        if (secilenIl && ilceler[secilenIl]) {
            ilceler[secilenIl].forEach(ilce => {
                const option = document.createElement('option');
                option.value = ilce.toLowerCase();
                option.textContent = ilce;
                ilceSelect.appendChild(option);
            });
        }
        mahkemeInput.value = '';
    });

    ilceSelect.addEventListener('change', () => {
        const il = ilSelect.value;
        const ilce = ilceSelect.value;

        if (il && ilce) {
            mahkemeInput.value = `${capitalize(il)} ${capitalize(ilce)} ASLİYE HUKUK MAHKEMESİ`;
        } else {
            mahkemeInput.value = '';
        }
    });
}

// Küçük yardımcı fonksiyon: İlk harfi büyük yapar
function capitalize(text) {
    if (!text) return '';
    return text.charAt(0).toUpperCase() + text.slice(1);
}

// Dilekçe hazırlama sayfasına yönlendirme
function showDilekceHazirla(type) {
    const dilekceTypeTitle = document.getElementById('dilekceTypeTitle');
    const dilekceMetni = document.getElementById('dilekceMetni');
    const mahkemeAdi = document.getElementById('mahkemeAdi');

    // Şablonları buraya ekleyebilirsin
    const dilekceSablonlari = {
        'ad-soyad': `[TARİH]
[T.C. KİMLİK NUMARASI]
[ADINIZ SOYADINIZ]
[AÇIK ADRESİNİZ]
[TEL/E-POSTA]

[İLGİLİ MAHKEMENİN ADI] BİLDİRİLMEK ÜZERE
[NÜFUSA KAYITLI OLDUĞUNUZ YER] ASLİYE HUKUK MAHKEMESİ SAYIN HAKİMLİĞİNE

DAVACI: [ADINIZ SOYADINIZ] (T.C. Kimlik No: [T.C. KİMLİK NUMARANIZ])

KONU: Ad ve/veya soyad değişikliği talebimdir.

AÇIKLAMALAR:
1. Nüfus kayıtlarında adım/soyadım "[MEVCUT AD/SOYAD]" olarak geçmektedir. Ancak bu isim/soyisim;
[GEREKÇENİZİ DETAYLI OLARAK AÇIKLAYIN]

2. Türk Medeni Kanunu'nun 27. maddesi uyarınca, haklı sebeplerin varlığı halinde ad ve soyadı değişikliği talep edilebilmektedir. Yukarıda açıkladığım nedenler, kanunda öngörülen haklı sebep koşulunu karşılamaktadır.

3. Bu nedenle adımın/soyadımın "[YENİ ADINIZ/SOYADINIZ]" olarak değiştirilmesini talep ediyorum. Talep ettiğim yeni isim/soyisim, kamu düzenine aykırı olmayıp, kimseyi yanıltıcı nitelikte değildir.

HUKUKİ SEBEPLER:
4721 Sayılı Türk Medeni Kanunu md. 27
5490 Sayılı Nüfus Hizmetleri Kanunu
İlgili mevzuat

DELİLLER:
Nüfus kayıt örneği
Kimlik fotokopisi
Adres kayıt belgesi
[Varsa psikolojik rapor]
[Varsa ismin/soyismin yarattığı sorunları gösteren belgeler]
Tanık beyanları
Her türlü yasal delil

SONUÇ VE İSTEM: Yukarıda arz ve izah ettiğim nedenlerle;
1. Adımın/soyadımın "[YENİ ADINIZ/SOYADINIZ]" olarak değiştirilmesine,
2. Kararın nüfus idaresine bildirilmesine,
3. Yargılama giderlerinin tarafıma yükletilmesine,
Karar verilmesini saygılarımla arz ve talep ederim.

[TARİH]

DAVACI
[ADINIZ SOYADINIZ]
[İMZA]

EKLER:
1. Nüfus kayıt örneği
2. Kimlik fotokopisi
3. [Diğer delil ve belgeler]`,
        'evlenme-izni': `[TARİH]
[T.C. KİMLİK NUMARASI]
[ADINIZ SOYADINIZ (VELİ/VASİ)]
[AÇIK ADRESİNİZ]
[TEL/E-POSTA]
[İLGİLİ YER] AİLE MAHKEMESİ SAYIN HAKİMLİĞİNE
(Küçüğün yerleşim yerinin bulunduğu ildeki/ilçedeki Aile Mahkemesi)
DAVACI VELİLER: [ANNE ADINIZ SOYADINIZ] (T.C. Kimlik No: [ANNE T.C. KİMLİK NUMARASI])
[BABA ADINIZ SOYADINIZ] (T.C. Kimlik No: [BABA T.C. KİMLİK NUMARASI])
KÜÇÜK: [KÜÇÜĞÜN ADI SOYADI] (T.C. Kimlik No: [KÜÇÜĞÜN T.C. KİMLİK NUMARASI])
KONU: [KÜÇÜĞÜN ADI SOYADI]'nın evlenmesine izin verilmesi talebimizdir.
AÇIKLAMALAR:
1. Velisi bulunduğumuz [KÜÇÜĞÜN ADI SOYADI], [DOĞUM TARİHİ] doğumlu olup, 16 yaşını doldurmuş
ancak henüz 18 yaşını doldurmamıştır. [Not: Türk Medeni Kanunu'na göre en az 16 yaşını doldurmuş
olmak gerekir.]
2. Küçük çocuğumuz [KÜÇÜĞÜN ADI SOYADI], [EVLENMEK İSTENİLEN KİŞİNİN ADI SOYADI] (T.C. Kimlik
No: [EVLENİLECEK KİŞİNİN T.C. KİMLİK NUMARASI]) ile evlenmek istemektedir. Evlenmek istediği kişi
[EVLENMEK İSTENİLEN KİŞİNİN YAŞI] yaşında olup [EVLENMEK İSTENİLEN KİŞİNİN AÇIK ADRESİ]
adresinde ikamet etmektedir.
3. Evlilik için Türk Medeni Kanunu'nun 124/2 maddesi uyarınca mahkemenizden izin talep etmekteyiz.
Bu evlilik için gerekli olağanüstü bir durum ve haklı sebepler aşağıda açıklanmıştır: [Aşağıdaki
sebepler arasından geçerli olanları detaylı olarak açıklayın:
Evlilik dışı hamilelik durumu (doktor raporu eklemeyi unutmayın)
Tarafların kültürel/sosyal gerekçeleri
Tarafların duygusal bağlılığı ve birlikte yaşamaya başlamaları
Ekonomik yaşam koşulları
Ailelerin onayı ve desteği
Küçüğün fiziksel ve ruhsal olgunluğu
Evlilik için gerekli ekonomik/sosyal şartların varlığı
Evliliğin küçüğün menfaatine olması]
4. Küçüğün ve evleneceği kişinin evlilik konusundaki rızaları tam olup, biz veliler de bu evliliğe tam
olarak rıza göstermekteyiz. Evlenecek kişilerin bu evlilikten beklentileri ve gelecek planları şunlardır:
[Tarafların evlilikten beklentilerini ve gelecek planlarını detaylı olarak açıklayın.]
5. Bu evlilik, küçüğün sosyal, psikolojik ve ekonomik yönden menfaatine olacaktır. [Bu iddianızı
destekleyecek açıklamaları yapın.]
HUKUKİ SEBEPLER:
4721 Sayılı Türk Medeni Kanunu md. 124/2
İlgili mevzuat
DELİLLER:
Küçüğün nüfus kayıt örneği
Evlenecek kişinin nüfus kayıt örneği
Tarafların rıza beyanları
[Varsa hamilelik raporu]
[Varsa psikolojik olgunluk raporu]
[Varsa sosyal ve ekonomik durum belgeleri]
[Varsa evlilik başvuru belgeleri]
Tanık beyanları
Her türlü yasal delil
SONUÇ VE İSTEM: Yukarıda arz ve izah ettiğim nedenlerle;
1. Türk Medeni Kanunu'nun 124/2 maddesi uyarınca velayetimiz altında bulunan [KÜÇÜĞÜN ADI
SOYADI]'nın [EVLENMEK İSTENİLEN KİŞİNİN ADI SOYADI] ile evlenmesine izin verilmesine,
2. Mahkemenizce gerekli görülürse sosyal inceleme raporu alınmasına,
3. Yargılama giderlerinin tarafımıza yükletilmesine,
Karar verilmesini saygılarımla arz ve talep ederim. [TARİH]
VELİLER
[ANNE ADINIZ SOYADINIZ] [BABA ADINIZ SOYADINIZ]
[İMZA] [İMZA]
KÜÇÜĞÜN BEYANI
Ben [KÜÇÜĞÜN ADI SOYADI], kendi özgür irademle [EVLENMEK İSTENİLEN KİŞİNİN ADI SOYADI] ile
evlenmek istiyorum. Bu evlilik için mahkemenizden izin verilmesini talep ediyorum.
[KÜÇÜĞÜN ADI SOYADI]
[İMZA]
EKLER:
1. Nüfus kayıt örnekleri (küçük ve evlenecek kişi)
2. [Varsa tıbbi raporlar]
3. [Diğer delil ve belgeler]`,
        'ergin-kilma': `[TARİH]
[T.C. KİMLİK NUMARASI]
[ADINIZ SOYADINIZ]
[AÇIK ADRESİNİZ]
[TEL/E-POSTA]
[İLGİLİ YER] ASLİYE HUKUK MAHKEMESİ SAYIN HAKİMLİĞİNE
(Yerleşim yerinizin bulunduğu ildeki/ilçedeki Asliye Hukuk Mahkemesi)
DAVACI: [ADINIZ SOYADINIZ] (T.C. Kimlik No: [T.C. KİMLİK NUMARANIZ])
VELİ/VASİ: [VELİ/VASİ ADINIZ SOYADINIZ] (T.C. Kimlik No: [VELİ/VASİ T.C. KİMLİK NUMARASI])
KONU: Ergin kılınma (TMK md. 12 uyarınca) talebimdir.
AÇIKLAMALAR:
1. Ben [ADINIZ SOYADINIZ], [DOĞUM TARİHİNİZ] doğumluyum ve halen 15 yaşımı doldurmuş
bulunmaktayım. [Not: Bu dilekçe yalnızca 15 yaşını doldurmuş küçükler için geçerlidir.]
2. Türk Medeni Kanunu'nun 12. maddesi uyarınca, 15 yaşını dolduran küçük, kendi isteği ve velisinin
rızasıyla mahkemece ergin kılınabilmektedir.
3. Halihazırda ekonomik bağımsızlığımı kazanmış bulunmaktayım. [Aşağıdaki bilgileri detaylı olarak
açıklayın:
Ne tür bir işte çalıştığınız
Aylık ortalama geliriniz
Ne kadar süredir çalıştığınız
İş yerinizin bilgileri
Kendi geçiminizi nasıl sağladığınız
Fiziksel ve ruhsal gelişiminizin erginliğin getireceği sorumlulukları taşımaya elverişli olduğunu]
4. Velim/vasim de ergin kılınmama rıza göstermektedir. Bu husus ekli rıza belgesinde/beyanında açıkça
görülmektedir.
5. Ergin kılınmamı gerektiren sebepler şunlardır: [Ergin kılınma talebinizin gerekçelerini açıklayın.
Örneğin:
İş hayatında karşılaştığınız yasal engeller
Ticari faaliyetleri bağımsız yürütme ihtiyacı
Mali konularda karar verme gerekliliği
Eğitim ve sağlık konularında kendi kararlarınızı verme ihtiyacı
Sosyal ve ekonomik hayatta karşılaştığınız engeller]
HUKUKİ SEBEPLER:
4721 Sayılı Türk Medeni Kanunu md. 12
İlgili mevzuat
DELİLLER:
Nüfus kayıt örneği
Veli/vasinin yazılı izin belgesi
İş sözleşmesi/İşveren yazısı
Gelir belgeleri (maaş bordrosu, banka hesap dökümü vb.)
Çalışma belgesi
Varsa işyeri belgeleri
Tanık beyanları
Her türlü yasal delil
SONUÇ VE İSTEM: Yukarıda arz ve izah ettiğim nedenlerle;
1. Türk Medeni Kanunu'nun 12. maddesi uyarınca ergin kılınmama,
2. Kararın nüfus idaresine bildirilmesine,
3. Mahkemenizce gerekli görülürse sosyal inceleme raporu alınmasına,
4. Yargılama giderlerinin tarafıma yükletilmesine,
Karar verilmesini saygılarımla arz ve talep ederim. [TARİH]
DAVACI
[ADINIZ SOYADINIZ]
[İMZA]
VELİ/VASİ ONAY
[VELİ/VASİ ADINIZ SOYADINIZ]
[İMZA]
EKLER:
1. Nüfus kayıt örneği
2. Veli/vasi izin belgesi
3. Gelir belgeleri
4. [Diğer delil ve belgeler]`
    };

    switch (type) {
        case 'ad-soyad':
            dilekceTypeTitle.textContent = 'Ad Soyad Değişikliği Dilekçesi';
            dilekceMetni.value = dilekceSablonlari['ad-soyad'];
            break;
        case 'evlenme-izni':
            dilekceTypeTitle.textContent = 'Evlenme İzni Dilekçesi';
            dilekceMetni.value = dilekceSablonlari['evlenme-izni'];
            break;
        case 'ergin-kilma':
            dilekceTypeTitle.textContent = 'Ergin Kılınma Dilekçesi';
            dilekceMetni.value = dilekceSablonlari['ergin-kilma'];
            break;
        default:
            dilekceTypeTitle.textContent = 'Dilekçe Şablonu';
            dilekceMetni.value = '';
            break;
    }

    // Mahkeme adını ilgili inputtan al ve gizli inputa ata
    const mahkemeInput = document.getElementById(`mahkeme${capitalize(type)}`);
    if (mahkemeInput && mahkemeAdi) {
        mahkemeAdi.value = mahkemeInput.value || '';
    }

    showPage('dilekce-sablonu');
}

// Önizleme modalını aç
window.previewDilekce = function () {
    const previewContent = document.getElementById('previewContent');
    const dilekceMetni = document.getElementById('dilekceMetni');
    const previewModal = document.getElementById('previewModal');

    if (!previewContent || !dilekceMetni || !previewModal) return;

    // Satır sonlarında <br> olacak şekilde ayarlayalım
    previewContent.innerHTML = dilekceMetni.value.replace(/\n/g, '<br>');
    previewModal.classList.add('active');
    document.body.style.overflow = 'hidden';
};

// Önizleme modalını kapat
window.closePreview = function () {
    const previewModal = document.getElementById('previewModal');
    if (previewModal) {
        previewModal.classList.remove('active');
        document.body.style.overflow = '';
    }
};

// ESC ile modal kapatma
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
        window.closePreview();
    }
});

// Modal dışına tıklayınca kapatma
document.addEventListener('DOMContentLoaded', () => {
    const previewModal = document.getElementById('previewModal');
    if (previewModal) {
        previewModal.addEventListener('click', e => {
            if (e.target === previewModal) {
                window.closePreview();
            }
        });
    }
});

// PDF indirme fonksiyonu (html2pdf.js gerektirir)
function downloadPDF() {
    const element = document.getElementById('previewContent');
    if (!element) return;

    const opt = {
        margin: 1,
        filename: 'dilekce.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
    };

    // html2pdf kütüphanesi yüklenmiş olmalı
    html2pdf().set(opt).from(element).save();
}

// Mobil menü toggle fonksiyonu
function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    if (navMenu) navMenu.classList.toggle('active');
}

// Sayfa yüklendiğinde yapılacaklar
document.addEventListener('DOMContentLoaded', () => {
    // Court formları için ayar
    setupCourtForm('ilAdSoyad', 'ilceAdSoyad', 'mahkemeAdSoyad');
    setupCourtForm('ilEvlenme', 'ilceEvlenme', 'mahkemeEvlenme');
    setupCourtForm('ilErgin', 'ilceErgin', 'mahkemeErgin');

    // Disclaimer checkbox ve buton eventleri
    const checkbox = document.getElementById('disclaimerCheckbox');
    if (checkbox) {
        checkbox.addEventListener('change', toggleContinueButton);
    }
    const continueButton = document.getElementById('continueButton');
    if (continueButton) {
        continueButton.addEventListener('click', continueToProcess);
    }

    // Modal dışına tıklayınca disclaimer modal kapanması
    const disclaimerModal = document.getElementById('disclaimerModal');
    if (disclaimerModal) {
        disclaimerModal.addEventListener('click', e => {
            if (e.target === disclaimerModal) {
                disclaimerModal.classList.remove('active');
            }
        });
    }

    // Başlangıçta home sayfasını göster
    showPage('home');
});
