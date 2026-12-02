// app/lib/batarya-kopru.js — Doorway köprüsü (Kasım 2026, Beyti kararı)
//
// vakDili() desenine göre SESSİZ kişiselleştirme: Type Lens doorway hipotezine
// göre karakter çalışmasının ilk boşluğuna bir giriş çerçevesi + sorusu seçer.
// Köprü İÇERİK ÜRETMEZ — yalnız kanon seti okur (coreRapor.setler[hipotez]).
//
// KURALLAR:
//   - Karar 31 (oyuncu-yüzü): tip adı / 4-harf iç anahtar / skor / marj / komşu
//     / İngilizce psikoloji jargonu ASLA dönmez. Yalnız doorway'in oyuncu-yüzü
//     sesi (core-rapor seti — Filiz onaylı, "your character" register).
//   - Karar 21 (gate yok): köprü karakter erişimini KİLİTLEMEZ; yalnız ilk
//     boşluğa bir çerçeve ekler. Doorway yoksa → null → mevcut davranış.
//   - İçerik kapısı ("onaylı tipler"): yalnız .gecerli set açılır. Set yoksa/
//     geçersizse null → mevcut davranış. Uydurma içerik YOK.
//   - PLACEMENT onayı (Filiz): karakter sayfasında RENDER flag arkasında
//     (lib/flags.js · doorwayKopruAcik — varsayılan KAPALI). Flag kapalıyken
//     tüketici bu helper'ı çağırmamalı; çağırsa bile içerik oyuncu-yüzü güvenli.
import { doorwaySeti } from './core-rapor-motor';

// hipotez: Type Lens 4-harf sonucu (typeLensSonucGetir().hipotez).
// Döner: { giris, girisSorusu } | null.
export function bataryaKopru(hipotez) {
  if (typeof hipotez !== 'string' || hipotez.length !== 4 || hipotez.includes('?')) return null;
  const set = doorwaySeti(hipotez);              // null => set gecerli değil => mevcut davranış
  if (!set) return null;
  const ilkSoru = (set.maddeler || []).find((m) => m && m.tip === 'madde' && m.metin);
  if (!ilkSoru) return null;
  return {
    giris: set.giris || null,                    // doorway'in oyuncu-yüzü çerçevesi (tip adı YOK)
    girisSorusu: ilkSoru.metin,                  // ilk giriş sorusu (kanon set)
  };
}
