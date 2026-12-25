'use client';

// app/lib/dil.js
// ITC Actor's Gym — Dil (tr/en) context. theme.js deseninin birebir simetriği.
//
// Anti-flash: layout.js'deki inline `dilScript` <html> üzerine data-lang + lang
// attribute'unu React'ten ÖNCE basar. Bu provider mount'ta onu okur.
// Varsayılan: 'tr'. localStorage anahtarı: 'itc-lang'.

import { createContext, useContext, useEffect, useState, useCallback } from 'react';

const DilContext = createContext({ dil: 'tr', dilAyarla: () => {} });

export function DilProvider({ children }) {
  const [dil, setDilState] = useState('tr');

  useEffect(() => {
    const aktif = document.documentElement.getAttribute('data-lang');
    if (aktif === 'tr' || aktif === 'en' || aktif === 'de') {
      setDilState(aktif);
    }
  }, []);

  const dilAyarla = useCallback((yeni) => {
    setDilState(yeni);
    try {
      localStorage.setItem('itc-lang', yeni);
    } catch (e) {}
    document.documentElement.setAttribute('data-lang', yeni);
    document.documentElement.setAttribute('lang', yeni);
  }, []);

  return (
    <DilContext.Provider value={{ dil, dilAyarla }}>
      {children}
    </DilContext.Provider>
  );
}

export const useDil = () => useContext(DilContext);

// Kısa yardımcı: sözlük nesnesinden aktif dili DEEP-MERGE ile seç.
// Kullanım: const s = ceviri(willyI18n, dil); s.nav.kalibrasyon
//
// Fallback zinciri anahtar BAZINDA (üst-seviye değil): de → en → tr. Yani
// aktif dilde EKSİK (undefined) bir alt-anahtar bir üst dile düşer; tr taban.
// `de` (Almanca) için gerçek içerik vardır (chrome + karakter chrome); eksik
// alanlar artık `en`'e düşer (Alman kullanıcı için İngilizce Türkçeden yakın),
// sonra `tr`. `en` için eksikler doğrudan `tr`'ye düşer.
//
// Not: Sonuç (sozluk, dil) başına CACHE'lenir (WeakMap) — sözlükler modül-sabiti
// olduğundan deep-merge yalnız ilk çağrıda hesaplanır; sonraki render'lar O(1).
function nesneMi(x) { return x && typeof x === 'object' && !Array.isArray(x); }
function derinBirlestir(taban, ustu) {
  if (ustu === undefined) return taban;
  if (nesneMi(taban) && nesneMi(ustu)) {
    const r = { ...taban };
    for (const k in ustu) r[k] = derinBirlestir(taban[k], ustu[k]);
    return r;
  }
  return ustu; // dizi/ilkel: tanımlıysa üst dil kazanır
}

const _ceviriCache = typeof WeakMap !== 'undefined' ? new WeakMap() : null;

export function ceviri(sozluk, dil) {
  if (!sozluk) return sozluk;
  const d = (dil === 'tr' || dil === 'en' || dil === 'de') ? dil : 'tr';
  if (_ceviriCache) {
    let perDil = _ceviriCache.get(sozluk);
    if (perDil && d in perDil) return perDil[d];
    if (!perDil) { perDil = {}; _ceviriCache.set(sozluk, perDil); }
    perDil[d] = _ceviriHesapla(sozluk, d);
    return perDil[d];
  }
  return _ceviriHesapla(sozluk, d);
}

function _ceviriHesapla(sozluk, d) {
  const tr = sozluk.tr, en = sozluk.en, de = sozluk.de;
  // Her hedef, TAM bir tabanın üstüne bindirilir; hedefte eksik (undefined)
  // anahtar bir üst kaynağa düşer. Böylece taban BLOĞU boş/kısmi olsa bile
  // (ör. batarya i18n: tr={}, en=kaynak) sonuç dolu kalır — boş blok ARTIK
  // kilitlenmeye yol açmaz (eski 'tr -> sozluk.tr' ham dönüşü kaldırıldı).
  if (d === 'de') return derinBirlestir(derinBirlestir(tr, en), de); // de > en > tr
  if (d === 'en') return derinBirlestir(tr, en);                     // en > tr
  return derinBirlestir(en, tr);                                     // tr > en (tr tamsa saf tr)
}
