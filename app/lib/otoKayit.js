'use client';

// app/lib/otoKayit.js — IMZA: TEL-KAYIT-01
// Yazarken otomatik kayıt. Yalnız blur'a güvenmek telefonda metin kaybettirir:
// iPhone'da uygulama değiştirince, ekran kilitlenince ya da sekme kapanınca
// blur gelmeyebilir. Bu hook metni dört anda gönderir: kısa bir duraklamadan
// sonra, alandan çıkınca, sayfa arkaya geçince ve bileşen kapanınca.
//
// onYaz(metin) → 'kaydedildi' | 'gecici' | 'hata' | undefined (kulis.js anKaydet).

import { useCallback, useEffect, useRef, useState } from 'react';

export function useOtoKayit(deger, onYaz, gecikme = 1200) {
  const ilk = deger || '';
  const [metin, setMetin] = useState(ilk);
  const [durum, setDurum] = useState(null);
  const guncel = useRef(ilk);     // ekrandaki metin
  const gonderilen = useRef(ilk); // en son gönderilen metin
  const onYazRef = useRef(onYaz);
  const zaman = useRef(null);
  const bagli = useRef(true);

  useEffect(() => { onYazRef.current = onYaz; });

  // Dışarıdan gelen değer yalnız bekleyen yazı YOKSA ekrana geçer.
  useEffect(() => {
    const d = deger || '';
    if (d === gonderilen.current || guncel.current !== gonderilen.current) return;
    gonderilen.current = d;
    guncel.current = d;
    setMetin(d);
  }, [deger]);

  const gonder = useCallback(async () => {
    clearTimeout(zaman.current);
    const m = guncel.current;
    const onceki = gonderilen.current;
    if (m === onceki) return;
    gonderilen.current = m;
    const sonuc = await onYazRef.current(m);
    // Yazılamadıysa bir sonraki fırsatta (blur, bağlantı dönünce) yeniden dene.
    if (sonuc === 'hata' && gonderilen.current === m) gonderilen.current = onceki;
    if (bagli.current && guncel.current === m) setDurum(sonuc ?? null);
  }, []);

  const yaz = useCallback((yeni) => {
    guncel.current = yeni;
    setMetin(yeni);
    setDurum(null);
    clearTimeout(zaman.current);
    zaman.current = setTimeout(gonder, gecikme);
  }, [gonder, gecikme]);

  useEffect(() => {
    bagli.current = true;
    const gizlenince = () => { if (document.visibilityState === 'hidden') gonder(); };
    document.addEventListener('visibilitychange', gizlenince);
    window.addEventListener('pagehide', gonder);
    window.addEventListener('online', gonder);
    return () => {
      bagli.current = false;
      document.removeEventListener('visibilitychange', gizlenince);
      window.removeEventListener('pagehide', gonder);
      window.removeEventListener('online', gonder);
      gonder();
    };
  }, [gonder]);

  return { metin, durum, yaz, gonder };
}
