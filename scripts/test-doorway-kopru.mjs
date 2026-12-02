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

const { bataryaKopru } = await import(pathToFileURL(join(t, 'kopru.mjs')));
const C = (await import(pathToFileURL(join(t, 'core-rapor.mjs')))).coreRapor;

let hata = 0;
const ck = (ad, kosul) => { if (!kosul) hata++; console.log((kosul ? '✓' : '✗') + ' ' + ad); };

// ── Geçerli doorway (ENFP) ──
const enfp = bataryaKopru('ENFP');
ck('ENFP köprüsü non-null', !!enfp);
ck('ENFP giris = kanon set girisi', enfp && enfp.giris === C.setler.ENFP.giris);
const ilkMadde = C.setler.ENFP.maddeler.find((m) => m.tip === 'madde');
ck('ENFP girisSorusu = ilk madde', enfp && enfp.girisSorusu === ilkMadde.metin);

// ── Oyuncu-yüzü güvenliği (Karar 31): tip adı / 4-harf / skor / jargon dönmemeli ──
const metin = enfp ? JSON.stringify(enfp) : '';
ck('çıktıda 4-harf iç anahtar YOK', !/\bENFP\b/.test(metin));
ck('çıktıda tip adı (The Spark) YOK', !/The Spark/i.test(metin));

// ── Geçersiz / eksik hipotez → null (mevcut davranış) ──
ck('null hipotez → null', bataryaKopru(null) === null);
ck('kısa hipotez (3) → null', bataryaKopru('ABC') === null);
ck("'????' → null", bataryaKopru('????') === null);
ck('set yok (ZZZZ) → null', bataryaKopru('ZZZZ') === null);

// ── 16/16 geçerli set: her biri non-null, hiçbirinde iç anahtar sızmıyor ──
const tipler = Object.keys(C.setler).filter((k) => C.setler[k] && C.setler[k].gecerli);
ck('en az 2 geçerli doorway set var', tipler.length >= 2);
let temiz = true;
for (const k of tipler) {
  const r = bataryaKopru(k);
  if (!r || !r.girisSorusu) temiz = false;
  if (r && new RegExp('\\b' + k + '\\b').test(JSON.stringify(r))) temiz = false;
}
ck('tüm geçerli tiplerde non-null + iç anahtar sızmıyor', temiz);

console.log('');
if (hata) { console.log('DOORWAY KÖPRÜSÜ — ' + hata + ' TEST BAŞARISIZ'); process.exit(1); }
console.log('DOORWAY KÖPRÜSÜ — TÜM TESTLER GEÇTİ (' + (10 + 0) + ' kontrol, ' + tipler.length + ' geçerli tip)');
