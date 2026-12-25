// =====================================================================
// scripts/test-i18n-ceviri.mjs — ceviri() deep-merge + BOŞ BLOK güvenliği
// Regresyon: batarya i18n gibi taban-bloğu boş (tr={}, en=kaynak) sözlükte
// ceviri('tr') ÇÖKMEMELİ (eski ham 'return sozluk.tr' hatası — batarya web'de
// açılmıyordu). Karakter gibi tr-tam sözlükte 'tr' saf tr kalmalı.
// Çalıştırma (repo kökünden): node scripts/test-i18n-ceviri.mjs
// DOĞRULAMA İMZASI: ITC-CEVIRI-BOSBLOK-20261225
// =====================================================================
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

// dil.js'in react'e bağımlı olmayan kuyruğunu (ceviri + yardımcılar) al.
const src = readFileSync('app/lib/dil.js', 'utf8');
const kuyruk = src.slice(src.indexOf('function nesneMi'));
const t = mkdtempSync(join(tmpdir(), 'ceviri-'));
writeFileSync(join(t, 'c.mjs'), kuyruk);
const { ceviri } = await import(pathToFileURL(join(t, 'c.mjs')));

let hata = 0;
const ck = (ad, kosul) => { if (!kosul) hata++; console.log((kosul ? '✓' : '✗') + ' ' + ad); };

// Batarya-benzeri: taban (tr) BOŞ, en kaynak.
const bat = { en: { header: { note: 'EN' }, hub: { baslik: 'Get to know' } }, tr: {}, de: {} };
let crash = false, v;
try { v = ceviri(bat, 'tr').header.note; } catch (e) { crash = true; }
ck('batarya tr: ÇÖKMEZ + header.note=EN (en fallback)', !crash && v === 'EN');
ck('batarya en: header.note=EN', ceviri(bat, 'en').header.note === 'EN');
ck('batarya de: header.note=EN', ceviri(bat, 'de').header.note === 'EN');
ck('batarya tr.hub.baslik=Get to know', ceviri(bat, 'tr').hub.baslik === 'Get to know');

// Karakter-benzeri: tr TAM taban; en/de overlay.
const kar = { tr: { a: 'tA', n: { x: 'tX', y: 'tY' } }, en: { a: 'eA', n: { x: 'eX' } }, de: { a: 'dA' } };
ck('karakter tr saf: tr.a=tA', ceviri(kar, 'tr').a === 'tA');
ck('karakter tr saf: tr.n.x=tX', ceviri(kar, 'tr').n.x === 'tX');
ck('karakter en: a=eA', ceviri(kar, 'en').a === 'eA');
ck('karakter en: n.y=tY (en yok -> tr)', ceviri(kar, 'en').n.y === 'tY');
ck('karakter de: a=dA', ceviri(kar, 'de').a === 'dA');
ck('karakter de: n.x=eX (de yok -> en)', ceviri(kar, 'de').n.x === 'eX');
ck('karakter de: n.y=tY (de/en yok -> tr)', ceviri(kar, 'de').n.y === 'tY');

// Tek-blok sözlük (yalnız en) — her hedef en döner, çökme yok.
const tek = { en: { k: 'E' } };
ck('tek-blok en: tr->en', ceviri(tek, 'tr').k === 'E');
ck('tek-blok en: de->en', ceviri(tek, 'de').k === 'E');

console.log('');
if (hata) { console.log('CEVIRI BOŞ-BLOK — ' + hata + ' TEST BAŞARISIZ'); process.exit(1); }
console.log('CEVIRI BOŞ-BLOK GÜVENLİĞİ — TÜM TESTLER GEÇTİ (13 kontrol)');
