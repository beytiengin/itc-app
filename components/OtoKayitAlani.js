'use client';

// components/OtoKayitAlani.js — IMZA: TEL-KAYIT-01
// An yazma alanı (Hamlet · Macbeth · Willy · Nina ortak): yazarken kaydeder ve
// yalnız gerçekten olanı söyler — mühürlendi / cihazda geçici / kaydedilemedi.

import { usePathname } from 'next/navigation';
import { useDil } from '../app/lib/dil';
import { misafirMetin, useOturum } from '../app/lib/misafir';
import { useOtoKayit } from '../app/lib/otoKayit';

const uyariStil = {
  fontFamily: 'var(--font-body), sans-serif', fontWeight: 300, fontSize: '0.72rem',
  color: 'var(--uyari)', lineHeight: 1.5, alignSelf: 'flex-end', textAlign: 'right',
};

// Oturum yokken: "cihazında geçici — giriş yap" satırı.
export function GeciciNot({ stil }) {
  const { dil } = useDil();
  const mt = misafirMetin(dil);
  const yol = usePathname() || '/';
  return (
    <span style={{ ...uyariStil, ...stil }}>
      {mt.gecici}{' '}
      <a href={`/giris?geri=${encodeURIComponent(yol)}`} style={{ color: 'var(--accent)', textDecoration: 'none', whiteSpace: 'nowrap' }}>{mt.girisYap}</a>
    </span>
  );
}

export default function OtoKayitAlani({ deger, onYaz, placeholder, yonerge, muhurlendi = '✓', alanStil }) {
  const { anonim } = useOturum();
  const { dil } = useDil();
  const { metin, durum, yaz, gonder } = useOtoKayit(deger, onYaz);

  const dolu = metin.trim().length > 0;
  // Sayfa açılışında yüklenen metin de kayıtlıdır; oturuma göre doğru etiketi al.
  const kayitli = dolu && metin === (deger || '') && anonim !== null;
  const gosterge = !dolu ? null : durum || (kayitli ? (anonim ? 'gecici' : 'kaydedildi') : null);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
      <textarea
        value={metin}
        onChange={(e) => yaz(e.target.value)}
        onBlur={gonder}
        placeholder={placeholder}
        rows={3}
        style={{
          width: '100%', padding: '0.6rem 0.75rem', border: '1px solid var(--rule)',
          backgroundColor: 'var(--bg-elevated)', color: 'var(--ink)',
          fontFamily: 'var(--font-body), sans-serif', fontWeight: 300, fontSize: '0.85rem',
          lineHeight: 1.65, resize: 'vertical', boxSizing: 'border-box', outline: 'none',
          caretColor: 'var(--accent)', ...alanStil,
        }}
      />
      {gosterge === 'kaydedildi' ? (
        <span style={{ fontFamily: 'var(--font-body), sans-serif', fontWeight: 300, fontSize: '0.65rem', letterSpacing: '0.2em', color: 'var(--accent)', textTransform: 'uppercase', alignSelf: 'flex-end' }}>{muhurlendi}</span>
      ) : gosterge === 'gecici' ? (
        <GeciciNot />
      ) : gosterge === 'hata' ? (
        <span role="alert" style={uyariStil}>{misafirMetin(dil).hata}</span>
      ) : yonerge ? (
        <span style={{ fontFamily: 'var(--font-display), serif', fontStyle: 'italic', fontSize: '0.74rem', color: 'var(--ink-muted)', alignSelf: 'flex-end' }}>{yonerge}</span>
      ) : null}
    </div>
  );
}
