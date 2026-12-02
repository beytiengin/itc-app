// =====================================================================
// scripts/test-doorway-kopru.mjs — Doorway köprüsü (bataryaKopru) birim testi
// Yapı: helper yalnız kanon seti (coreRapor.setler[hipotez]) okur; tip adı/
// skor/jargon dönmez; geçersiz/eksik hipotezde null (mevcut davranış).
// Çalıştırma (repo kökünden): node scripts/test-doorway-kopru.mjs
// DOĞRULAMA İMZASI: ITC-DOORWAY-KOPRU-TEST-20261202
// =====================================================================
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const t = mkdtempSync(join(tmpdir(), 'kopru-'));
writeFileSync(join(t, 'aps-rapor.mjs'), readFileSync('data/kalibrasyon/aps-rapor.js', 'utf8'));
writeFileSync(join(t, 'core-rapor.mjs'), readFileSync('data/kalibrasyon/core-rapor.js', 'utf8'));
writeFileSync(join(t, 'question-bank.mjs'), readFileSync('data/kalibrasyon/question-bank.js', 'utf8'));
writeFileSync(join(t, 'aps-motor.mjs'),
  readFileSync('app/lib/aps-rapor-motor.js', 'utf8')
    .replace("'../../data/kalibrasyon/aps-rapor'", "'./aps-rapor.mjs'"));
writeFileSync(join(t, 'core-motor.mjs'),
  readFileSync('app/lib/core-rapor-motor.js', 'utf8')
    .replace("'../../data/kalibrasyon/core-rapor'", "'./core-rapor.mjs'")
    .replace("'../../data/kalibrasyon/question-bank'", "'./question-bank.mjs'")
    .replace("'./aps-rapor-motor'", "'./aps-motor.mjs'")
    .replace("'../../data/kalibrasyon/aps-rapor'", "'./aps-rapor.mjs'"));
writeFileSync(join(t, 'kopru.mjs'),
  readFileSync('app/lib/batarya-kopru.js', 'utf8')
    .replace("'./core-rapor-motor'", "'./core-motor.mjs'"));

const mod = await import(pathToFileURL(join(t, 'kopru.mjs')));
const { bataryaKopru, ONAYLI_KOPRU_TIPLERI } = mod;
const C = (await import(pathToFileURL(join(t, 'core-rapor.mjs')))).coreRapor;

let hata = 0;
const ck = (ad, kosul) => { if (!kosul) hata++; console.log((kosul ? '✓' : '✗') + ' ' + ad); };

// ── Allow-list: başlangıçta YALNIZ Spark (ENFP) + Hearth (ESFJ) ──
ck('allow-list = [ENFP, ESFJ]', JSON.stringify(ONAYLI_KOPRU_TIPLERI) === JSON.stringify(['ENFP', 'ESFJ']));

// ── Onaylı doorway (ENFP · The Spark) ──
const enfp = bataryaKopru('ENFP');
ck('ENFP köprüsü non-null', !!enfp);
ck('ENFP giris = kanon set girisi', enfp && enfp.giris === C.setler.ENFP.giris);
const ilkMadde = C.setler.ENFP.maddeler.find((m) => m.tip === 'madde');
ck('ENFP girisSorusu = ilk madde', enfp && enfp.girisSorusu === ilkMadde.metin);

// ── Onaylı doorway (ESFJ · The Hearth) ──
ck('ESFJ köprüsü non-null', !!bataryaKopru('ESFJ'));

// ── Oyuncu-yüzü güvenliği (Karar 31): tip adı / 4-harf / skor / jargon dönmemeli ──
const metin = enfp ? JSON.stringify(enfp) : '';
ck('çıktıda 4-harf iç anahtar YOK', !/\bENFP\b/.test(metin));
ck('çıktıda tip adı (The Spark) YOK', !/The Spark/i.test(metin));

// ── Geçerli set AMA onaylı DEĞİL (INTJ) → null (mevcut davranış) ──
ck('INTJ seti geçerli ama allow-list dışı', C.setler.INTJ && C.setler.INTJ.gecerli === true);
ck('INTJ (onaysız) → null', bataryaKopru('INTJ') === null);

// ── Geçersiz / eksik hipotez → null ──
ck('null hipotez → null', bataryaKopru(null) === null);
ck('kısa hipotez (3) → null', bataryaKopru('ABC') === null);
ck("'????' → null", bataryaKopru('????') === null);
ck('set yok (ZZZZ) → null', bataryaKopru('ZZZZ') === null);

// ── Yalnız allow-list tipleri açılır; hiçbirinde iç anahtar sızmıyor ──
let temiz = true;
for (const k of ONAYLI_KOPRU_TIPLERI) {
  const r = bataryaKopru(k);
  if (!r || !r.girisSorusu) temiz = false;
  if (r && new RegExp('\\b' + k + '\\b').test(JSON.stringify(r))) temiz = false;
}
ck('tüm onaylı tiplerde non-null + iç anahtar sızmıyor', temiz);
// Allow-list DIŞI tüm geçerli setler null dönmeli
let disiNull = true;
for (const k of Object.keys(C.setler)) {
  if (ONAYLI_KOPRU_TIPLERI.includes(k)) continue;
  if (bataryaKopru(k) !== null) disiNull = false;
}
ck('allow-list dışı tüm tipler → null', disiNull);

console.log('');
if (hata) { console.log('DOORWAY KÖPRÜSÜ — ' + hata + ' TEST BAŞARISIZ'); process.exit(1); }
console.log('DOORWAY KÖPRÜSÜ — TÜM TESTLER GEÇTİ (14 kontrol · onaylı: ' + ONAYLI_KOPRU_TIPLERI.join(', ') + ')');
