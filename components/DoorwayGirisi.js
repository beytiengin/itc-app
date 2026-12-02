'use client';

// components/DoorwayGirisi.js — Doorway köprüsünün SESSİZ giriş kartı.
//
// Karakter çalışmasının ilk boşluğunda, oyuncunun doorway hipotezine göre
// seçilmiş bir giriş çerçevesi + sorusu gösterir. Tip adı / skor / jargon YOK
// (Karar 31). İçerik app/lib/batarya-kopru.js'ten gelir (kanon set). Köprü
// kapalıysa / doorway yoksa tüketici bunu HİÇ render etmemeli (null köprü).
//
// Pedagojik: bir kapı, bir etiket değil — "metot görünmez, oyuncu görünür".
export default function DoorwayGirisi({ kopru, etiket }) {
  if (!kopru || !kopru.girisSorusu) return null;
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', gap: '0.5rem',
      padding: '1rem 1.1rem', marginBottom: '1rem',
      border: '1px solid var(--accent-rule)', borderRadius: 2,
      backgroundColor: 'var(--accent-bg)',
    }}>
      <span style={{
        fontFamily: 'var(--font-body), sans-serif', fontWeight: 400, fontSize: '0.6rem',
        letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--ink-muted)',
      }}>
        {etiket || 'A way in'}
      </span>
      {kopru.giris && (
        <p style={{
          fontFamily: 'var(--font-display), serif', fontStyle: 'italic', fontWeight: 300,
          fontSize: '0.95rem', lineHeight: 1.55, color: 'var(--ink)', margin: 0,
        }}>
          {kopru.giris}
        </p>
      )}
      <p style={{
        fontFamily: 'var(--font-body), sans-serif', fontWeight: 400,
        fontSize: '0.9rem', lineHeight: 1.5, color: 'var(--ink-soft)', margin: 0,
      }}>
        {kopru.girisSorusu}
      </p>
    </div>
  );
}
