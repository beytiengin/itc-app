// data/batarya-i18n.js — Batarya (Modül I) oyuncu-yüzü UI-chrome i18n İSKELETİ
//
// AMAÇ: Bataryanın ARAYÜZ (chrome) dizelerini çeviriye hazırlamak. EN kaynaktır;
// `tr` ve `de` blokları şimdilik BOŞ yer tutucudur — `ceviri()` anahtar-bazında
// EN'e düşürür (deep-merge: de→en→tr), yani çevrilmemiş alanlar İngilizce görünür
// (mevcut davranış korunur). Çevirmen bu iki bloğu doldurdukça dil devreye girer.
//
// KAPSAM DIŞI (burada ASLA yer almaz — başka katmanlarda, kilitli/kaynak EN):
//   - FKA enstrüman içeriği: consent paragrafları, Intake soruları, Type Lens 44
//     madde, APS/Emotional maddeleri, rapor metinleri → data/kalibrasyon/*.js
//     (verbatim EN, Karar 64/64a kilidi; çeviri YALNIZ Filiz'den gelir).
//   - Type Lens 44 madde çevirisi YAPILMAZ (Beyti talimatı).
//
// Yalnızca ITC'nin kendi ürettiği oyuncu-yüzü chrome dizeleri çevrilebilir.
// Kullanım: const bc = ceviri(bataryaI18n, dil); bc.hub.baslik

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
    consent: {
      kaydet: 'Saving…',
      basla: 'I consent — begin',
    },
    research: {
      eyebrow: 'Optional · research',
      taslakRozet: 'Draft — pending approval',
      taslakMetin:
        'You can also choose to let your anonymized answers help improve this instrument through research. ' +
        'This is entirely optional and separate from using the app: you can take the whole assessment and take ' +
        'part in none of it. You can withdraw from research at any time, and withdrawal removes your data from ' +
        'any future research use. The final wording of this notice — including the data controller, retention ' +
        'period, and how to withdraw — is still being finalized.',
      kutuEtiket: 'Yes, I’d also like my anonymized answers to help research (optional — you can continue without this).',
    },
    hub: {
      baslik: 'Get to know yourself better',
      aciklama:
        'Your short intake and doorway are recorded — character work is open to you already. ' +
        'Everything below is optional, in any order, whenever you like. None of it gates your ' +
        'access to the characters; each one simply deepens a different part of the map.',
      kalanIntake: 'Finish your background (optional) →',
    },
  },

  // TR — yer tutucu (boş). Çevirmen doldurana dek ceviri() EN'e düşürür.
  tr: {},

  // DE — yer tutucu (boş). Çevirmen doldurana dek ceviri() EN'e düşürür.
  de: {},
};

export default bataryaI18n;
