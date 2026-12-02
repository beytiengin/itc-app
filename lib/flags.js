'use client';

// STUDYO-FLAG-A1
// Stüdyo pilotu feature flag arkasında. Menüde görünmez; yalnızca env veya ?studyo=1.
export function studyoAcik(searchParams) {
  if (process.env.NEXT_PUBLIC_STUDYO === '1') return true;
  try {
    if (typeof window !== 'undefined') {
      const u = new URL(window.location.href);
      if (u.searchParams.get('studyo') === '1') {
        sessionStorage.setItem('studyo', '1');
      }
      return sessionStorage.getItem('studyo') === '1';
    }
  } catch (e) {}
  return false;
}

// DOORWAY-KOPRU-FLAG (Kasım 2026 — placement onayı Filiz'de)
// Doorway köprüsünün KARAKTER SAYFASINDAKİ render'ı flag arkasında. Varsayılan
// KAPALI (helper yapı olarak hazır; içerik yalnız onaylı tiplerde).
// İKİ AÇMA YOLU:
//   1) Deploy toggle — env NEXT_PUBLIC_DOORWAY_KOPRU=1 (her ortam; admin kontrollü).
//   2) ?doorwaykopru=1 — YALNIZ production DIŞINDA (local/preview). Production'da
//      param tek başına yetmez; admin hesap kontrolü viewer'da (async kocRolum).
// Böylece production'da rastgele kullanıcı ?doorwaykopru=1 ile açamaz.
function uretimMi() {
  const v = process.env.NEXT_PUBLIC_VERCEL_ENV; // Vercel: production|preview|development
  if (v) return v === 'production';
  return process.env.NODE_ENV === 'production';
}

export function doorwayKopruAcik() {
  if (process.env.NEXT_PUBLIC_DOORWAY_KOPRU === '1') return true;
  if (uretimMi()) return false; // production'da param yok sayılır (admin yolu viewer'da)
  try {
    if (typeof window !== 'undefined') {
      const u = new URL(window.location.href);
      if (u.searchParams.get('doorwaykopru') === '1') {
        sessionStorage.setItem('doorwaykopru', '1');
      }
      return sessionStorage.getItem('doorwaykopru') === '1';
    }
  } catch (e) {}
  return false;
}

// ?doorwaykopru=1 URL'de var mı? (production'da admin kontrolüyle birlikte kullanılır)
export function doorwayKopruParamVar() {
  try {
    if (typeof window !== 'undefined') {
      return new URL(window.location.href).searchParams.get('doorwaykopru') === '1'
        || sessionStorage.getItem('doorwaykopru') === '1';
    }
  } catch (e) {}
  return false;
}

// BATARYA-FLAG (Karar 64 §6 — paralel faz)
// Actor Assessment Battery pilotu feature flag arkasında. Menüde görünmez;
// yalnızca env veya ?batarya=1. Eski /kalibrasyon switch koşullarına dek canlı.
export function bataryaAcik(searchParams) {
  if (process.env.NEXT_PUBLIC_BATARYA === '1') return true;
  try {
    if (typeof window !== 'undefined') {
      const u = new URL(window.location.href);
      if (u.searchParams.get('batarya') === '1') {
        sessionStorage.setItem('batarya', '1');
      }
      return sessionStorage.getItem('batarya') === '1';
    }
  } catch (e) {}
  return false;
}
