// app/kalibrasyon/page.js — REDIRECT (Karar 65 switch sonrasi)
//
// Modul I artik /batarya (ITC Actor Assessment Battery). Eski bes-bolumlu
// lineer kalibrasyon akisi (Profil -> Beceri -> VAK -> MBTI -> Panksepp)
// emekliye ayrildi; CTA + Navigasyon zaten /batarya'ya bakiyordu, bu rota
// da oraya yonlendirir. Eski akis kodu + Almanca katmani git gecmisinde
// korunur (kalibrasyon-de.js dokunulmadi; vak_sonuclari salt-okur arsiv).
import { redirect } from 'next/navigation';

export default function Kalibrasyon() {
  redirect('/batarya');
}
