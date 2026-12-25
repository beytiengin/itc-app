// data/batarya-i18n.js — Batarya (Modül I) oyuncu-yüzü UI-chrome i18n
//
// EN kaynaktır; `tr` TAM (Kasım/Aralık 2026 · Beyti A kararı — chrome TR
// tamamlandı). `de` boş yer tutucu — ceviri() anahtar-bazında EN'e düşürür.
//
// KAPSAM DIŞI (burada ASLA yer almaz — FKA enstrümanı, verbatim EN, Karar
// 64/64a kilidi; çeviri yalnız Filiz'den):
//   - consent paragrafları + onay kutuları (batarya.js intake.consent)
//   - Intake soruları, Type Lens 44 madde, APS/Emotional/M4-9 maddeleri
//   - Likert ölçek açıklamaları, modül ad/açıklamaları (batarya.moduleMap)
//   - micro-reveal MESAJLARI (routing.js metin, m3-pack) — yalnız sarmalayıcı
//     (buton + "Module N · complete" + "complete" rozeti) çevrilir
//   - rapor içerikleri (core-rapor, tip-raporlari, aps-rapor, coach-rapor)
//
// Kullanım: const bc = ceviri(bataryaI18n, dil); bc.genel.devam

const bataryaI18n = {
  en: {
    loading: 'Loading…',
    header: {
      availableNote: 'This assessment is currently available in English.',
    },
    auth: {
      girisGerekli: 'Please sign in to take the assessment — your answers are stored securely in your own account.',
      girisButon: 'Sign in →',
    },
    genel: {
      devam: 'Continue',
      devamOk: 'Continue →',
      geri: '← Back',
      geriDuz: 'Back',
      basla: 'Start →',
      kaydetVeDevam: 'Save & continue',
      kaydediliyor: 'Saving…',
      kaydedilemedi: 'Could not save. Please try again.',
      geriAl: 'Undo',
      performansKaydet: 'Save this performance',
      cevapSayaci: '{n} / {t} answered — unanswered items are simply skipped.',
    },
    typeLens: {
      kismiUyari: "Every item needs a choice — the doorway can't be read from a partial answer.",
    },
    ilerleme: {
      consent: 'Consent',
      intake: 'Intake',
      type_lens: 'Module 1',
    },
    consent: {
      kaydet: 'Saving…',
      basla: 'I consent — begin',
      eksik: 'Please confirm all statements and add your name to continue.',
      imzaOtomatik: 'recorded automatically on submission.',
    },
    research: {
      eyebrow: 'Optional · research',
      taslakRozet: 'Draft — pending approval',
      kutuEtiket: 'Yes, I’d also like my anonymized answers to help research (optional — you can continue without this).',
    },
    intake: {
      simdiDegil: '← Not now',
      sec: '— select —',
      buraya: 'Type here…',
      acikUclu: 'Your answer (up to 500 words)…',
      eksikMaddeler: 'Some items are still unanswered — please go back and complete them.',
    },
    doorway: {
      prose1:
        'That part is done — your answers are in and safely kept. What comes back to you here is ' +
        'a doorway, not a label: a first hypothesis about how you enter a role. Hold it lightly.',
      prose2:
        'You can read it now, or carry on and come back to it whenever you like — it stays available.',
      raporButon: 'Read your Doorway report →',
    },
    retakeOnay: {
      baslik: 'Start the doorway again?',
      prose:
        'Retaking replaces the doorway you read from now on. Your earlier answers stay in the ' +
        "record — nothing is erased. This isn't meant to be done often: a doorway shifts with " +
        'time and work, not with mood.',
      evet: 'Yes, start again ↺',
      hayir: 'No, keep what I have',
    },
    launch: {
      tesekkur:
        'Thank you for your time — your answers are in and safely kept. The full report for this ' +
        'part is being built with care; it reaches you by the end of 2026.',
    },
    reveal: {
      tamamlandi: 'complete', // "Module N · complete" sarmalayıcısı
    },
    hub: {
      baslik: 'Get to know yourself better',
      aciklama:
        'Your short intake and doorway are recorded — character work is open to you already. ' +
        'Everything below is optional, in any order, whenever you like. None of it gates your ' +
        'access to the characters; each one simply deepens a different part of the map.',
      kalanIntake: 'Finish your background (optional) →',
      doorwayRapor: 'Read your Doorway report →',
      apsRapor: 'Read your Acting Performance Profile →',
      bitti: '✓ done',
      formB: 'Rate a performance (Form B',
      soFar: 'so far',
    },
    retakeSatiri: {
      prose: "It's been a season. If you'd like to see how your profile has shifted, you can retake — entirely optional.",
      buton: 'Retake {ad} →',
    },
    tipRaporu: {
      henuzHazir: "Your report isn't ready yet — it becomes available once Module 1 is complete with enough answered items.",
    },
  },

  // TR — chrome TAM. FKA enstrüman/rapor metni ve micro-reveal mesajları HARİÇ.
  tr: {
    loading: 'Yükleniyor…',
    header: {
      availableNote: 'Bu değerlendirme şu an yalnızca İngilizce sunuluyor.',
    },
    auth: {
      girisGerekli: 'Değerlendirmeyi almak için giriş yap — yanıtların kendi hesabında güvenle saklanır.',
      girisButon: 'Giriş yap →',
    },
    genel: {
      devam: 'Devam',
      devamOk: 'Devam →',
      geri: '← Geri',
      geriDuz: 'Geri',
      basla: 'Başla →',
      kaydetVeDevam: 'Kaydet ve devam et',
      kaydediliyor: 'Kaydediliyor…',
      kaydedilemedi: 'Kaydedilemedi. Lütfen tekrar dene.',
      geriAl: 'Geri al',
      performansKaydet: 'Bu performansı kaydet',
      cevapSayaci: '{n} / {t} yanıtlandı — yanıtsız maddeler atlanır.',
    },
    typeLens: {
      kismiUyari: 'Her madde bir seçim ister — kapı, yarım bir yanıttan okunamaz.',
    },
    ilerleme: {
      consent: 'Onam',
      intake: 'Tanışma',
      type_lens: 'Modül 1',
    },
    consent: {
      kaydet: 'Kaydediliyor…',
      basla: 'Onaylıyorum — başla',
      eksik: 'Devam etmek için tüm maddeleri onayla ve adını yaz.',
      imzaOtomatik: 'gönderildiğinde otomatik kaydedilir.',
    },
    research: {
      eyebrow: 'İsteğe bağlı · araştırma',
      taslakRozet: 'Taslak — onay bekliyor',
      kutuEtiket: 'Evet, anonim yanıtlarımın araştırmaya katkı sağlamasını da isterim (isteğe bağlı — bunsuz da devam edebilirsin).',
    },
    intake: {
      simdiDegil: '← Şimdi değil',
      sec: '— seç —',
      buraya: 'Buraya yaz…',
      acikUclu: 'Yanıtın (en fazla 500 sözcük)…',
      eksikMaddeler: 'Bazı maddeler hâlâ yanıtsız — lütfen geri dönüp tamamla.',
    },
    doorway: {
      prose1:
        'Bu bölüm tamam — yanıtların alındı ve güvenle saklanıyor. Burada sana dönen şey bir ' +
        'etiket değil, bir kapı: role nasıl girdiğine dair ilk bir tahmin. Onu hafifçe tut.',
      prose2:
        'İstersen şimdi okuyabilir ya da devam edip dilediğin zaman geri dönebilirsin — her zaman erişilebilir kalır.',
      raporButon: 'Kapı raporunu oku →',
    },
    retakeOnay: {
      baslik: 'Kapıyı yeniden mi başlatalım?',
      prose:
        'Yeniden almak, bundan sonra okuduğun kapının yerine geçer. Önceki yanıtların kayıtta ' +
        'kalır — hiçbir şey silinmez. Bu sık yapılacak bir şey değil: bir kapı ruh hâline göre ' +
        'değil, zamanla ve çalışmayla değişir.',
      evet: 'Evet, yeniden başlat ↺',
      hayir: 'Hayır, olduğu gibi kalsın',
    },
    launch: {
      tesekkur:
        'Zaman ayırdığın için teşekkürler — yanıtların alındı ve güvenle saklanıyor. Bu bölümün ' +
        'tam raporu özenle hazırlanıyor; 2026 sonunda sana ulaşacak.',
    },
    reveal: {
      tamamlandi: 'tamamlandı',
    },
    hub: {
      baslik: 'Kendini daha iyi tanı',
      aciklama:
        'Kısa tanışman ve kapın kayıtlı — karakter çalışması sana zaten açık. Aşağıdaki her şey ' +
        'isteğe bağlı; dilediğin sırada, dilediğin zaman. Hiçbiri karakterlere erişimini kısıtlamaz; ' +
        'her biri haritanın yalnızca farklı bir yanını derinleştirir.',
      kalanIntake: 'Tanışmanı tamamla (isteğe bağlı) →',
      doorwayRapor: 'Kapı raporunu oku →',
      apsRapor: 'Oyunculuk Performans Profilini oku →',
      bitti: '✓ tamam',
      formB: 'Bir performansı değerlendir (Form B',
      soFar: 'şu ana dek',
    },
    retakeSatiri: {
      prose: 'Bir mevsim geçti. Profilinin nasıl değiştiğini görmek istersen yeniden alabilirsin — tamamen isteğe bağlı.',
      buton: '{ad} — yeniden al →',
    },
    tipRaporu: {
      henuzHazir: 'Raporun henüz hazır değil — Modül 1 yeterli sayıda madde yanıtlanarak tamamlandığında erişilebilir olur.',
    },
  },

  // DE — yer tutucu (boş). ceviri() EN'e düşürür.
  de: {},
};

export default bataryaI18n;
