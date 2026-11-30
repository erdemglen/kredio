/**
 * Güncel piyasa faiz oranları — haftalık pazartesi rutininde elle güncellenir.
 *
 * Banka yönlendirmesi / lead generation amaçlı değildir; yalnızca bilgilendirme
 * amacıyla piyasa ortalamalarını gösterir. Kaynak: TCMB haftalık kredi faiz
 * istatistikleri ve kamuya açık banka karşılaştırma siteleri.
 */

export interface RateSnapshot {
  /** ISO tarih — bu oranların geçerli olduğu hafta */
  date: string;
  /** TCMB politika faizi, yıllık, % */
  policyRate: number;
  konut: { min: number; avg: number; source: string };
  ihtiyac: { min: number; avg: number; source: string };
  tasit: { min: number; avg: number; source: string };
  /** Bir sonraki TCMB PPK toplantı tarihi (varsa) */
  nextPpkDate?: string;
  /** Bu haftaya özel kısa not (opsiyonel) */
  note?: string;
}

export const RATE_HISTORY: RateSnapshot[] = [
  {
    date: "2026-08-04",
    policyRate: 37,
    konut: { min: 2.84, avg: 3.66, source: "Vakıf Katılım (en uygun), piyasa ortalaması" },
    ihtiyac: { min: 3.19, avg: 4.1, source: "Piyasa ortalaması" },
    tasit: { min: 3.29, avg: 4.2, source: "Piyasa ortalaması" },
    nextPpkDate: "2026-09-10",
    note:
      "TCMB politika faizi 23 Temmuz'da %37'de sabit tutuldu. Konut kredisi faizleri KKDF/BSMV istisnası ve kamu bankası rekabeti nedeniyle piyasa ortalamasının belirgin altında.",
  },
  {
    date: "2026-08-10",
    policyRate: 37,
    konut: { min: 2.87, avg: 3.72, source: "Kuveyt Türk (en uygun), Hesapkurdu.com piyasa ortalaması" },
    ihtiyac: { min: 1.99, avg: 3.72, source: "Kuveyt Türk (en uygun, 100.000 TL), Hesapkurdu.com piyasa ortalaması" },
    tasit: { min: 3.14, avg: 3.72, source: "Vakıf Katılım (en uygun, 200.000 TL), Hesapkurdu.com piyasa ortalaması" },
    nextPpkDate: "2026-09-10",
    note:
      "TCMB politika faizi %37'de sabit, Ağustos'ta PPK toplantısı yok. Konut kredisinde en uygun teklif Vakıf Katılım'dan Kuveyt Türk'e geçti. Ağustos 2026 kira artış tavanı (TÜFE 12 aylık ortalama) %31,90 olarak açıklandı.",
  },
  {
    date: "2026-08-17",
    policyRate: 37,
    konut: { min: 2.87, avg: 3.7, source: "Kuveyt Türk (en uygun), Emlak Kulisi piyasa karşılaştırması" },
    ihtiyac: { min: 1.99, avg: 3.7, source: "Kuveyt Türk (en uygun, 100.000 TL), Hesapkurdu.com piyasa ortalaması" },
    tasit: { min: 3.14, avg: 3.7, source: "Vakıf Katılım (en uygun, 200.000 TL), Hesapkurdu.com piyasa ortalaması" },
    nextPpkDate: "2026-09-10",
    note:
      "TCMB politika faizi %37'de sabit; Ağustos'ta PPK toplantısı yok, gözler 10 Eylül'deki toplantıda. BDDK, bankaların kart limitlerini 1 Ocak 2027'ye kadar müşteri gelirine göre yeniden ayarlamasını zorunlu kıldı — yüksek limiti olup az kullanan kart sahiplerinin limiti kısmen düşebilir.",
  },
  {
    date: "2026-08-24",
    policyRate: 37,
    konut: { min: 2.65, avg: 3.62, source: "İş Bankası (en uygun), Emlak Kulisi / Taşınmaz Haber piyasa karşılaştırması" },
    ihtiyac: { min: 1.99, avg: 3.73, source: "Kuveyt Türk (en uygun, 100.000 TL), Hesapkurdu.com piyasa ortalaması (21 Ağustos)" },
    tasit: { min: 3.14, avg: 3.73, source: "Vakıf Katılım (en uygun, 200.000 TL), Hesapkurdu.com piyasa ortalaması (21 Ağustos)" },
    nextPpkDate: "2026-09-10",
    note:
      "TCMB politika faizi %37'de sabit; 10 Eylül'deki PPK toplantısına 2 hafta kaldı. Konut kredisinde liderlik katılım bankalarından İş Bankası'na geçti (%2,65) — bankalar arası rekabet piyasa ortalamasını da hafif aşağı çekti. BDDK'nın 30 Temmuz'daki kararı yalnızca kalkınma/yatırım bankalarının risk grubu kredi sınırlarını ilgilendiriyor, tüketici kredisi faizine doğrudan etkisi yok.",
  },
  {
    date: "2026-08-31",
    policyRate: 37,
    konut: {
      min: 2.65,
      avg: 3.6,
      source:
        "İş Bankası (en uygun), Hesapkurdu.com / Taşınmaz Haber piyasa karşılaştırması",
    },
    ihtiyac: {
      min: 1.99,
      avg: 3.73,
      source:
        "Kuveyt Türk (en uygun, 100.000 TL), Hesapkurdu.com piyasa ortalaması (21 Ağustos)",
    },
    tasit: {
      min: 2.69,
      avg: 3.73,
      source:
        "Ziraat Bankası (en uygun, 28 Ağustos karşılaştırması), Hesapkurdu.com piyasa ortalaması (21 Ağustos)",
    },
    nextPpkDate: "2026-09-10",
    note:
      "TCMB politika faizi %37'de sabit; 10 Eylül PPK toplantısına bir hafta kaldı — anket yapılan 20 ekonomistin 18'i faizin sabit kalacağını öngörüyor. Konut kredisinde İş Bankası %2,65 ile liderliğini sürdürüyor. Taşıt kredisinde Ziraat Bankası %2,69-2,99 bandıyla öne çıktı. Eylül ayı kira artış tavanı 3 Eylül'de açıklanan TÜİK verisiyle %31,79 oldu (Ağustos: %31,90; piyasa beklentisi %30,98 idi).",
  },
  {
    date: "2026-09-07",
    policyRate: 37,
    konut: {
      min: 2.87,
      avg: 3.7,
      source:
        "Kuveyt Türk (en uygun, 1.000.000 TL / 120 ay, 6 Eylül), Hesapkurdu.com piyasa ortalaması (4 Eylül)",
    },
    ihtiyac: {
      min: 1.99,
      avg: 3.7,
      source:
        "Kuveyt Türk (en uygun, 100.000 TL / 12 ay, 6 Eylül), Hesapkurdu.com piyasa ortalaması (4 Eylül)",
    },
    tasit: {
      min: 3.14,
      avg: 3.7,
      source:
        "Vakıf Katılım (en uygun, 200.000 TL / 48 ay, 7 Eylül), Hesapkurdu.com piyasa ortalaması (4 Eylül)",
    },
    nextPpkDate: "2026-09-10",
    note:
      "TCMB politika faizi %37'de sabit; PPK kararı 10 Eylül Perşembe 14:00'te açıklanacak — Matriks anketinde 27 ekonomistin 21'i faizin sabit kalmasını, 6'sı indirim bekliyor; ilk indirim için medyan beklenti Ekim (%36), yıl sonu %35. 6 Eylül'de açıklanan yeni OVP (2027-2029), 2026 yıl sonu enflasyon tahminini %16'dan %28,4'e çıkardı. Konut kredisinde İş Bankası'nın %2,65'lik teklifi karşılaştırma listelerinden çıktı (banka %3,10'da); en uygun oran %2,87 ile yeniden Kuveyt Türk'te, Ziraat %2,89 ile ikinci. TCMB haftalık verisine göre 28 Ağustos haftasında konut kredisi ortalama faizi yıllık %41,89'a geriledi.",
  },
  {
    date: "2026-09-16",
    policyRate: 37,
    konut: {
      min: 2.87,
      avg: 3.68,
      source:
        "Kuveyt Türk (en uygun, 1.000.000 TL / 120 ay, 16 Eylül), Hesapkurdu.com piyasa ortalaması (11 Eylül)",
    },
    ihtiyac: {
      min: 1.99,
      avg: 3.68,
      source:
        "Kuveyt Türk (en uygun, 100.000 TL / 12 ay, 15 Eylül), Hesapkurdu.com piyasa ortalaması (11 Eylül)",
    },
    tasit: {
      min: 3.14,
      avg: 3.68,
      source:
        "Vakıf Katılım (en uygun, 200.000 TL / 48 ay, 16 Eylül), Hesapkurdu.com piyasa ortalaması (11 Eylül)",
    },
    nextPpkDate: "2026-10-22",
    note:
      "TCMB, 10 Eylül'de politika faizini beklentilere paralel %37'de sabit tuttu (gecelik borç verme %40, borçlanma %35,5); karar metni enflasyonun ana eğiliminin gerilediğini ve iç talebin zayıf seyrettiğini not ederken enerji fiyatlarını yukarı yönlü risk olarak korudu. Bir sonraki PPK 22 Ekim; ekonomistler ilk indirim için Ekim'i işaret ediyor, yıl sonu politika faizi beklentisi %35. TCMB'nin Eylül Piyasa Katılımcıları Anketi'nde yıl sonu enflasyon beklentisi %29,61'e yükseldi. Karar sonrası vitrin oranları değişmedi: konutta Kuveyt Türk %2,87, Ziraat %2,89; Akbank %3,25'ten %3,15'e indi. TCMB haftalık verisine göre 4 Eylül haftasında konut kredisi ortalama faizi yıllık %41,94, ihtiyaç kredisi %62,95. Kredi kartı azami faizleri Eylül'de de değişmedi (%3,25-%4,25).",
  },
  {
    date: "2026-09-22",
    policyRate: 37,
    konut: {
      min: 2.89,
      avg: 3.68,
      source:
        "Ziraat Bankası (en uygun, 1.000.000 TL / 120 ay, 21 Eylül), Hesapkurdu.com piyasa ortalaması (18 Eylül)",
    },
    ihtiyac: {
      min: 2.79,
      avg: 3.68,
      source:
        "Alternatif Bank (en uygun, 100.000 TL / 12 ay, 22 Eylül), Hesapkurdu.com piyasa ortalaması (18 Eylül)",
    },
    tasit: {
      min: 3.14,
      avg: 3.68,
      source:
        "Vakıf Katılım (en uygun, 200.000 TL / 48 ay, 21 Eylül), Hesapkurdu.com piyasa ortalaması (18 Eylül)",
    },
    nextPpkDate: "2026-10-22",
    note:
      "TCMB politika faizi %37'de sabit; bir sonraki PPK 22 Ekim. 17 Eylül'de yayımlanan toplantı özeti Eylül enflasyonunda eğitim kaynaklı mekanik bir düşüş beklendiğini not ederken Brent petrolün Eylül'ün ilk 10 gününde ortalama 103 dolara çıkmasını yukarı yönlü risk olarak vurguladı. Aynı hafta SPK'nın 7 portföy şirketine ait 130 fonu tasfiyeye alması (yaklaşık 809 milyar TL, 517 bin yatırımcı) sonrası TCMB haftalık repo fonlamasını artıracağını ve teminat iskontolarını düşüreceğini açıkladı; ekonomistler bu şokun 22 Ekim'de indirim olasılığını artırdığı görüşünde. Fed 16 Eylül'de 2023'ten bu yana ilk kez faiz artırdı (%3,75-4,00). Vitrinde iki değişiklik: ihtiyaç kredisinde Kuveyt Türk'ün %1,99 teklifi artık yalnızca 50.000 TL'ye kadar geçerli, 100.000 TL'de en uygun oran %2,79 ile Alternatif Bank (QNB %2,84); konutta Kuveyt Türk'ün %2,87'lik teklifi listeden çıktı, Ziraat %2,89 ile lider. TCMB haftalık verisine göre 11 Eylül haftasında konut kredisi ortalama faizi yıllık %41,93, ihtiyaç kredisi %64,14, taşıt %40,53; TL mevduat faizi %43,90'a geriledi.",
  },
  {
    date: "2026-09-28",
    policyRate: 37,
    konut: {
      min: 2.89,
      avg: 3.66,
      source:
        "Ziraat Bankası / Ziraat Katılım (en uygun, 1.000.000 TL / 120 ay, 25-28 Eylül), Hesapkurdu.com piyasa ortalaması (25 Eylül)",
    },
    ihtiyac: {
      min: 2.84,
      avg: 3.66,
      source:
        "QNB (en uygun, 100.000 TL / 12 ay, 27 Eylül), Hesapkurdu.com piyasa ortalaması (25 Eylül)",
    },
    tasit: {
      min: 2.99,
      avg: 3.66,
      source:
        "Dünya Katılım (en uygun, 200.000 TL / 48 ay, 27 Eylül), Hesapkurdu.com piyasa ortalaması (25 Eylül)",
    },
    nextPpkDate: "2026-10-22",
    note:
      "TCMB politika faizi %37'de sabit; bir sonraki PPK 22 Ekim. TCMB'nin 23 Ağustos'ta başlattığı haftalık repo ihaleleri ve 17 Eylül'deki ek likidite adımlarıyla (repo fonlamasını artırma, teminat iskontolarını düşürme) fiili fonlama maliyeti kademeli geriliyor; bazı kurumlar Ekim PPK'sında 100 baz puanlık indirim, yıl sonu için %34-36 bandında politika faizi bekliyor. Vitrinde üç değişiklik: konutta Ziraat Bankası ve Ziraat Katılım %2,89 ile lider (Kuveyt Türk'ün %2,87'lik teklifi listeden çıktı); ihtiyaç kredisinde QNB %2,84 ile öne geçti, geçen haftanın lideri Alternatif Bank %2,99'a yükseldi; taşıtta Dünya Katılım %2,99 ile ilk sırada. TCMB'nin haftalık banka verisine göre 18 Eylül haftasında konut kredisi gerçekleşen ortalama faizi %41,96'ya (+3 baz puan) çıkarken taşıt kredisinde %45,54'e (+501 baz puan, sert sıçrama) yükseldi, ihtiyaç kredisinde %63,03'e (-111 baz puan) geriledi; ticari kredi faizi %52,85 (-79 baz puan).",
  },
  {
    date: "2026-10-05",
    policyRate: 37,
    konut: {
      min: 2.87,
      avg: 3.61,
      source:
        "Kuveyt Türk (en uygun, 1.000.000 TL / 120 ay, 5 Ekim), Hesapkurdu.com piyasa ortalaması (5 Ekim)",
    },
    ihtiyac: {
      min: 2.77,
      avg: 3.61,
      source:
        "Kuveyt Türk (en uygun, 100.000 TL / 12 ay, 5 Ekim), Hesapkurdu.com piyasa ortalaması (2 Ekim)",
    },
    tasit: {
      min: 2.99,
      avg: 3.61,
      source:
        "Dünya Katılım (en uygun, 200.000 TL / 48 ay, 5 Ekim), Hesapkurdu.com piyasa ortalaması (2 Ekim)",
    },
    nextPpkDate: "2026-10-22",
    note:
      "TCMB politika faizi %37'de sabit; bir sonraki PPK 22 Ekim. Ekonomistler ağırlıklı olarak Ekim ve Aralık'ta 100'er baz puanlık indirim, yıl sonunda %35 bekliyor. TÜİK 5 Ekim'de Eylül enflasyonunu açıkladı: aylık %1,84 (AA Finans anketi beklentisi %2,18), yıllık %29,73, TÜFE 12 aylık ortalaması %31,49; Ekim ayında yenilenen kira sözleşmeleri için yasal tavan %31,49 oldu (Eylül: %31,79). BDDK 1 Ekim tarihli 11582 sayılı kararla kredi kartı asgari ödeme eşiğini 50.000 TL'den 100.000 TL'ye çıkardı: limiti 50.000-100.000 TL arasındaki kartlarda asgari oran %40'tan %20'ye iniyor; 11581 sayılı kararla da cep telefonu tüketici kredilerinde vade, fiyatı 40.000 TL'ye kadar olan telefonlarda 12 ay, üstünde 3 ay ile sınırlandı. Kart azami faiz oranları Ekim'de değişmedi (%3,25 / %3,75 / %4,25). Vitrinde üç değişiklik: konutta Kuveyt Türk'ün %2,87'lik teklifi listeye geri döndü ve Ziraat Bankası ile Ziraat Katılım'ın %2,89'unu geçti; ihtiyaç kredisinde Kuveyt Türk 100.000 TL / 12 ay için %2,77 ile lider (QNB %2,84, Odeabank %3,19); taşıtta Dünya Katılım %2,99 ile ilk sırada, Vakıf Katılım %3,14. TCMB'nin haftalık banka verisine göre 25 Eylül haftasında konut kredisi gerçekleşen ortalama faizi %41,82'ye (-14 baz puan) geriledi, taşıt kredisi %47,71'e (+217 baz puan) yükseldi, ihtiyaç kredisi %62,73'e (-30 baz puan) indi; TL ticari kredi %52,28 (-57 baz puan), TL mevduat %43,35 (-21 baz puan).",
  },
  {
    date: "2026-10-10",
    policyRate: 37,
    konut: {
      min: 2.87,
      avg: 3.61,
      source:
        "Kuveyt Türk (en uygun, 1.000.000 TL / 120 ay, 10 Ekim), Hesapkurdu.com piyasa ortalaması (9 Ekim)",
    },
    ihtiyac: {
      min: 2.84,
      avg: 3.61,
      source:
        "QNB (en uygun, 100.000 TL / 12 ay, 10 Ekim), Hesapkurdu.com piyasa ortalaması (9 Ekim)",
    },
    tasit: {
      min: 2.99,
      avg: 3.61,
      source:
        "Dünya Katılım (en uygun, 200.000 TL / 48 ay, 10 Ekim), Hesapkurdu.com piyasa ortalaması (9 Ekim)",
    },
    nextPpkDate: "2026-10-22",
    note:
      "TCMB politika faizi %37'de sabit; 22 Ekim Perşembe saat 14:00'teki PPK öncesinde beklentiler indirim yönünde. Citi, JPMorgan, Morgan Stanley ve Bank of America 100 baz puanlık indirimle %36 bekliyor (Citi, JPMorgan ve Morgan Stanley yıl sonu için %35); Goldman Sachs ise 7 Ekim değerlendirmesinde gevşeme için 'henüz erken' diyerek sabit tutma bekliyor. Eylül Piyasa Katılımcıları Anketi'nde de Ekim için %36, Aralık için %35 beklentisi vardı. Eylül'de yıllık enflasyon %29,73'e, yıllık çekirdek (C) %28,70'e geriledi; politika faizi ile manşet enflasyon arasındaki fark 7,27 puan. Vitrinde tek belirgin değişiklik ihtiyaç kredisinde: Kuveyt Türk'ün geçen haftaki %2,77'lik 12 ay teklifi %3,77'ye çıktı, liderlik QNB'de (%2,84; Alternatif Bank %2,99, Odeabank ve Anadolubank %3,19). Konutta Kuveyt Türk %2,87, Ziraat Bankası ve Ziraat Katılım %2,89, Garanti BBVA %3,13, Akbank %3,15; taşıtta Dünya Katılım %2,99, Vakıf Katılım %3,14. Piyasa ortalaması üç türde de %3,61'de yatay. TCMB'nin haftalık banka verisine göre 2 Ekim haftasında konut kredisi gerçekleşen ortalama faizi %41,87'ye (+5 baz puan) çıktı, taşıt kredisi %45,05'e (-266 baz puan) ve ihtiyaç kredisi %62,03'e (-70 baz puan) geriledi; TL ticari kredi %53,07 (+79 baz puan), TL mevduat %43,30 (-5 baz puan).",
  },
  {
    date: "2026-10-12",
    policyRate: 37,
    konut: {
      min: 2.87,
      avg: 3.61,
      source:
        "Kuveyt Türk (en uygun, 1.000.000 TL / 120 ay, 12 Ekim), Hesapkurdu.com piyasa ortalaması (9 Ekim)",
    },
    ihtiyac: {
      min: 2.84,
      avg: 3.61,
      source:
        "QNB (en uygun, 100.000 TL / 12 ay, 12 Ekim), Hesapkurdu.com piyasa ortalaması (9 Ekim)",
    },
    tasit: {
      min: 3.14,
      avg: 3.61,
      source:
        "Vakıf Katılım (en uygun taşıt finansmanı, 200.000 TL / 48 ay, 12 Ekim), Hesapkurdu.com piyasa ortalaması (9 Ekim)",
    },
    nextPpkDate: "2026-10-22",
    note:
      "TCMB politika faizi %37'de sabit; PPK 22 Ekim Perşembe 14:00'te, toplantı özeti 30 Ekim'de. Kurumların çoğunluğu 100 baz puanlık indirim (%36), Goldman Sachs sabit bekliyor. Taşıt kredisinde düzeltme: Hesapkurdu'nun taşıt sayfasında en üstte görünen Dünya Katılım %2,99 teklifi 'Konut Kredisi' ürünü olarak etiketli (200.000 TL / 48 ay taksiti 7.901 TL, KKDF/BSMV'siz hesapla birebir tutuyor); bu nedenle en uygun taşıt oranını Vakıf Katılım'ın %3,14'lük taşıt finansmanı olarak kaydettik. Dünya Katılım'ın taşıt kredisi %3,29. Önceki haftalardaki %2,99 kayıtlarının da aynı listelemeden gelmiş olması muhtemel, geriye dönük doğrulanamadı. İhtiyaç kredisinde QNB %2,84 ile lider; getirfinans %2,99 ile listeye girdi (Alternatif Bank %2,99, Odeabank ve Anadolubank %3,19). 24 ay vadede en uygun teklif getirfinans %2,99. Konut vitrini 10 Ekim'le aynı (Kuveyt Türk %2,87, Ziraat Bankası ve Ziraat Katılım %2,89). Piyasa ortalaması üç türde de %3,61. TCMB'nin 9 Ekim haftası verisi henüz yayımlanmadı; en son veri 2 Ekim haftası (konut %41,87, taşıt %45,05, ihtiyaç %62,03, TL mevduat %43,30).",
  },
  {
    date: "2026-10-26",
    policyRate: 36,
    konut: {
      min: 2.87,
      avg: 3.52,
      source:
        "Kuveyt Türk (en uygun, 1.000.000 TL / 120 ay, 26 Ekim), Hesapkurdu.com piyasa ortalaması (23 Ekim)",
    },
    ihtiyac: {
      min: 2.79,
      avg: 3.44,
      source:
        "Enpara (en uygun, 100.000 TL / 12 ay, 26 Ekim), Hesapkurdu.com piyasa ortalaması (23 Ekim)",
    },
    tasit: {
      min: 3.14,
      avg: 3.77,
      source:
        "Vakıf Katılım (en uygun taşıt finansmanı, 200.000 TL / 48 ay, 26 Ekim), Hesapkurdu.com piyasa ortalaması (23 Ekim)",
    },
    nextPpkDate: "2026-12-10",
    note:
      "TCMB 22 Ekim'de politika faizini 100 baz puan indirerek %37'den %36'ya çekti (yılın ikinci indirimi; 22 Ocak'tan sonra ilk). Gecelik borç verme faizi %39'a, borçlanma faizi %34,5'e indi. Karar metni ana eğilimdeki gerilemenin teyit edildiğini, enerji fiyatlarının yukarı yönlü risk olmayı sürdürdüğünü ve adımların toplantı bazlı, ihtiyatlı belirleneceğini söylüyor. Toplantı özeti 30 Ekim'de, bir sonraki PPK 10 Aralık'ta. Vitrinde ilk tepki ihtiyaç kredisinde: Enpara %3,54'ten %2,79'a indirip listenin başına geçti (QNB %2,84, Odeabank ve Alternatif Bank %2,99, Anadolubank %3,09); getirfinans ise %2,99'dan %3,29'a çıktı. Konutta tek değişiklik TEB'in %3,20'den %3,09'a inmesi; Kuveyt Türk %2,87, Ziraat Bankası ve Ziraat Katılım %2,89 yerinde. Taşıtta İş Bankası %3,59'dan %3,49'a indi, Vakıf Katılım %3,14 ile lider. Hesapkurdu piyasa ortalaması (23 Ekim) konutta %3,61'den %3,52'ye, ihtiyaçta %3,44'e geriledi, taşıtta ise %3,77'ye yükseldi. Taşıt sayfasında en üstteki Dünya Katılım %2,99 satırı hâlâ konut kredisi ürünü. TCMB'nin haftalık verisine göre 16 Ekim haftasında (indirim öncesi) konut kredisi %41,50 (-16 baz puan), ihtiyaç %61,50 (-71 baz puan), taşıt %43,63 (+386 baz puan), TL ticari kredi %48,44 (-458 baz puan), TL mevduat %42,88 (-6 baz puan). 9 Ekim haftası: konut %41,66, ihtiyaç %62,21, taşıt %39,77. İndirimin yansıyacağı ilk haftalık veri 2 Kasım'da.",
  },
  {
    date: "2026-11-02",
    policyRate: 36,
    konut: {
      min: 2.87,
      avg: 3.52,
      source:
        "Kuveyt Türk (en uygun, 1.000.000 TL / 120 ay, 2 Kasım), Hesapkurdu.com piyasa ortalaması (30 Ekim)",
    },
    ihtiyac: {
      min: 2.79,
      avg: 3.37,
      source:
        "Enpara (en uygun, 100.000 TL / 12 ay, 2 Kasım), Hesapkurdu.com piyasa ortalaması (30 Ekim)",
    },
    tasit: {
      min: 3.14,
      avg: 3.77,
      source:
        "Vakıf Katılım (en uygun taşıt finansmanı, 200.000 TL / 48 ay, 2 Kasım), Hesapkurdu.com piyasa ortalaması (30 Ekim)",
    },
    nextPpkDate: "2026-12-10",
    note:
      "TCMB politika faizi %36'da; 22 Ekim toplantısının özeti 30 Ekim'de yayımlandı. Özet, ana eğilimdeki gerilemenin 'teyit edildiğini' (Eylül'de 'işaret ediyor') ve ana eğilim göstergesinin ikinci çeyrekteki %2,2'den üçüncü çeyrekte %1,8'e indiğini söylüyor; Ekim'de gıda, akaryakıt, tüp gaz ve katı yakıt fiyatları nedeniyle tüketici enflasyonunun Eylül'e göre yükselmesini bekliyor. Görünümde belirgin ve kalıcı bozulma olursa sıkılaştırma şartı korunuyor. Ekim enflasyonu 3 Kasım Salı 10:00'da: TCMB anketi %2,11, AA Finans ortalaması %2,20, Matriks medyanı %2,40 aylık bekliyor (Eylül %1,84, yıllık %29,73). Kurumların çoğu 10 Aralık'ta 100 baz puanlık indirimle yıl sonu %35 bekliyor (dokuz kurumdan yedisi %35, Akbank dahil ikisi %36). Vitrinde değişiklik yalnız ihtiyaç kredisinde: getirfinans %3,29'dan %2,89'a indi, Alternatif Bank %2,99'dan %3,19'a çıktı; Enpara %2,79, QNB %2,84 ile ilk iki sırada. Konut (Kuveyt Türk %2,87, Ziraat Bankası ve Ziraat Katılım %2,89, Vakıf Katılım %2,94, QNB ve Halkbank %2,99) ve taşıt (Vakıf Katılım %3,14, Kuveyt Türk %3,24) vitrini 26 Ekim'le aynı. Hesapkurdu piyasa ortalaması (30 Ekim) ihtiyaçta %3,44'ten %3,37'ye geriledi, konutta %3,52 ve taşıtta %3,77'de sabit. Taşıt sayfasında en üstteki Dünya Katılım %2,99 satırı hâlâ konut kredisi ürünü. TCMB'nin 23 Ekim haftasına (indirim sonrası ilk hafta) ait haftalık faiz verisini kaynaklarda bulamadık; son erişilen veri 16 Ekim haftası (konut %41,50, ihtiyaç %61,50, taşıt %43,63, TL ticari kredi %48,44, TL mevduat %42,88).",
  },
  {
    date: "2026-11-09",
    policyRate: 36,
    konut: {
      min: 2.87,
      avg: 3.52,
      source:
        "Kuveyt Türk (en uygun, 1.000.000 TL / 120 ay, 9 Kasım), Hesapkurdu.com piyasa ortalaması (6 Kasım)",
    },
    ihtiyac: {
      min: 2.49,
      avg: 3.37,
      source:
        "GSPara ve Fenerpara (en uygun, 100.000 TL / 12 ay, 9 Kasım), Hesapkurdu.com piyasa ortalaması (6 Kasım)",
    },
    tasit: {
      min: 3.14,
      avg: 3.76,
      source:
        "Vakıf Katılım (en uygun taşıt finansmanı, 200.000 TL / 48 ay, 9 Kasım), Hesapkurdu.com piyasa ortalaması (6 Kasım)",
    },
    nextPpkDate: "2026-12-10",
    note:
      "TCMB politika faizi %36'da; sonraki PPK 10 Aralık, Enflasyon Raporu 12 Kasım'da. TÜİK'e göre Ekim'de TÜFE aylık %2,58 arttı (TCMB anketi %2,11, Matriks %2,40 bekliyordu); yıllık enflasyon %29,73'ten %29,77'ye çıktı, dört aylık düşüş durdu. Enerji %4,92 artarken hizmet enflasyonu aylık %2,15'ten %0,99'a indi; yıllık çekirdek C %28,28. TCMB ana eğilimin Ekim'de 'yataya yakın' seyrettiğini söyledi. Yİ-ÜFE aylık %1,65, yıllık %27,41. Kasım'da yenilenen kiraların yasal tavanı %31,23 (Ekim %31,49). Matriks derlemesinde dokuz kurumun yıl sonu TÜFE medyanı %29,8'e çıktı; Kuveyt Türk Yatırım, Tacirler, İş Yatırım, Ahlatcı ve İnfo 10 Aralık'ta 100 baz puan indirim (%35), Akbank, BBVA Research ve Goldman Sachs sabit bekliyor. Vitrinde değişiklik yine ihtiyaç kredisinde: GSPara ve Fenerpara 12 ay vadede %2,49 ile listenin başına girdi (24 ve 36 ayda %2,99); Enpara %2,79 (12-36 ay aynı), QNB %2,84; getirfinans %2,89'dan %3,29'a çıktı. Konut (Kuveyt Türk %2,87, Ziraat Bankası ve Ziraat Katılım %2,89) ve taşıt (Vakıf Katılım %3,14, Kuveyt Türk %3,24) vitrini değişmedi. Hesapkurdu piyasa ortalaması (6 Kasım) ihtiyaçta %3,37 ve konutta %3,52'de sabit, taşıtta %3,77'den %3,76'ya geriledi. Taşıt sayfasında önceki haftalarda en üstte görünen Dünya Katılım %2,99'luk konut ürünü satırı bu hafta listede yok. TCMB'nin 23 ve 30 Ekim haftalarına ait haftalık faiz verisini kaynaklarda yine bulamadık; son erişilen veri 16 Ekim haftası (konut %41,50, ihtiyaç %61,50, taşıt %43,63, TL mevduat %42,88).",
  },
  {
    date: "2026-11-16",
    policyRate: 36,
    konut: {
      min: 2.87,
      avg: 3.52,
      source:
        "Kuveyt Türk (en uygun, 1.000.000 TL / 120 ay, 16 Kasım), Hesapkurdu.com piyasa ortalaması (13 Kasım)",
    },
    ihtiyac: {
      min: 2.49,
      avg: 3.39,
      source:
        "GSPara ve Fenerpara (en uygun, 100.000 TL / 12 ay, 16 Kasım), Hesapkurdu.com piyasa ortalaması (13 Kasım)",
    },
    tasit: {
      min: 3.14,
      avg: 3.76,
      source:
        "Vakıf Katılım (en uygun taşıt finansmanı, 200.000 TL / 48 ay, 16 Kasım), Hesapkurdu.com piyasa ortalaması (13 Kasım)",
    },
    nextPpkDate: "2026-12-10",
    note:
      "TCMB politika faizi %36'da; sonraki PPK 10 Aralık. 12 Kasım'daki yılın son Enflasyon Raporu'nda 2026 yıl sonu enflasyon tahmini %28'den %29,5'e yükseltildi (2026 ara hedefi %24 korundu); 2027 ara hedefi %15'ten %21'e, 2028 ara hedefi %9'dan %13,5'e çekildi, 2029 için %9 belirlendi. Gerekçe: savaş kaynaklı enerji fiyatları ve gıda varsayımı (2026 ortalama petrol varsayımı 87,8'den 97,2 dolara, 2026 gıda enflasyonu varsayımı %28,5'ten %31,3'e). Karahan güncellemenin 'gevşeme sinyali taşımadığını' söyledi. Rapor sonrası ING ve Deutsche Bank 10 Aralık'ta 100 baz puan indirim (%35), Goldman Sachs sabit bekliyor. 11 Kasım'da TCMB (duyuru 2026-49) ihtiyaç ve taşıt kredilerinde sekiz haftalık büyüme sınırını %3'ten %3,5'e, KOBİ kredilerinde %5'ten %5,5'e, KOBİ dışı TL ticari kredilerde %2'den %2,5'e çıkardı; haberlere göre konut kredileri düzenlemenin dışında, yürürlük tarihi kaynaklarda belirtilmemiş. Vitrin: konut (Kuveyt Türk %2,87, Ziraat Bankası ve Ziraat Katılım %2,89) ve taşıt (Vakıf Katılım %3,14, Kuveyt Türk %3,24) liderleri değişmedi; taşıtta TEB ve Garanti BBVA %3,29'da (12 Ekim'de %3,39 ve %3,34). İhtiyaçta GSPara ve Fenerpara %2,49 ile önde; Odeabank %3,49'dan %3,19'a, Vakıfbank %4,73'ten %3,69'a, Türkiye Finans %3,59'dan %3,49'a, Şekerbank %4,10'dan %3,95'e indi; Akbank %3,39'dan %3,69'a, İş Bankası %3,88'den %4,08'e çıktı. Hesapkurdu piyasa ortalaması (13 Kasım) ihtiyaçta %3,37'den %3,39'a çıktı, konutta %3,52, taşıtta %3,76'da sabit. TCMB haftalık verisine göre 6 Kasım haftasında konut kredisi %41,33 (-16 baz puan), ihtiyaç %59,20 (+52 baz puan), taşıt %39,16 (-552 baz puan), TL ticari kredi %53,07 (+281 baz puan), TL mevduat %42,04 (-2 baz puan); baz puan değişimlerinden 30 Ekim haftası konut %41,49, ihtiyaç %58,68, taşıt %44,68 çıkıyor (16 Ekim: konut %41,50, ihtiyaç %61,50, taşıt %43,63). 23 Ekim haftası verisini hâlâ bulamadık.",
  },
  {
    date: "2026-11-23",
    policyRate: 36,
    konut: {
      min: 2.87,
      avg: 3.52,
      source:
        "Kuveyt Türk (en uygun, 1.000.000 TL / 120 ay, 23 Kasım), Hesapkurdu.com piyasa ortalaması (20 Kasım)",
    },
    ihtiyac: {
      min: 2.49,
      avg: 3.47,
      source:
        "GSPara ve Fenerpara (en uygun, 100.000 TL / 12 ay, 23 Kasım), Hesapkurdu.com piyasa ortalaması (20 Kasım)",
    },
    tasit: {
      min: 3.14,
      avg: 3.76,
      source:
        "Vakıf Katılım (en uygun taşıt finansmanı, 200.000 TL / 48 ay, 23 Kasım), Hesapkurdu.com piyasa ortalaması (20 Kasım)",
    },
    nextPpkDate: "2026-12-10",
    note:
      "TCMB politika faizi %36'da; sonraki PPK 10 Aralık, Kasım enflasyonu 3 Aralık Perşembe 10:00'da. BDDK 19 Kasım'da iki karar aldı (BDDK sitesinde 20 Kasım'da yayımlandı, ikisinde de yürürlük tarihi belirtilmemiş): 11604 sayılı kararla konut kredisinde kredi/değer oranının %75 azaltılması yalnız kendisi, eşi veya 18 yaş altı çocuklarıyla birlikte en az iki konutu olanlara uygulanacak (2023'ten beri en az bir konut yetiyordu); tek konutu olan ikinci evini 11364 sayılı kararın tam oranlarıyla (5 milyon TL'ye kadar A-B sınıfında %90) finanse edebilecek. 11605 sayılı kararla kredi kartı asgari ödeme oranı limiti 100.000-200.000 TL arasındaki kartlarda %40'tan %30'a indi; 100.000 TL ve altı %20, 200.000 TL üstü %40. TCMB'nin Kasım Piyasa Katılımcıları Anketi'nde (13 Kasım) Kasım ayı TÜFE beklentisi %1,09, Aralık %0,84, 2026 yıl sonu %30,04 (önceki %29,63); 10 Aralık için politika faizi beklentisi %35. Paratic'in derlemesinde (13 Kasım) 12 kurumdan 9'u 100 baz puan indirim, Garanti BBVA Yatırım, Goldman Sachs ve BBVA Research sabit bekliyor. Vitrin: konut (Kuveyt Türk %2,87, Ziraat Bankası ve Ziraat Katılım %2,89) ve taşıt (Vakıf Katılım %3,14, Kuveyt Türk %3,24) değişmedi. İhtiyaçta GSPara ve Fenerpara %2,49 ile önde; Enpara 12 ay vadede %2,79'dan %3,59'a çıktı, Alternatif Bank %3,19'dan %2,99'a, Odeabank %3,19'dan %3,05'e, Akbank %3,69'dan %3,59'a, Kuveyt Türk %3,77'den %3,47'ye indi; Fibabanka listede görünmüyor. Hesapkurdu piyasa ortalaması (20 Kasım) ihtiyaçta %3,39'dan %3,47'ye çıktı, konutta %3,52, taşıtta %3,76'da sabit. TCMB haftalık verisine göre 13 Kasım haftasında konut kredisi %41,35 (+2 baz puan), ihtiyaç %60,01 (+81 baz puan), taşıt %41,77 (+261 baz puan), TL ticari kredi %48,99 (-408 baz puan), TL mevduat %41,68 (-36 baz puan); değişimler 6 Kasım kaydıyla tutarlı. BDDK'ya göre 13 Kasım itibarıyla konut kredisi bakiyesi 859 milyar TL. Sonraki haftalık veri 26 Kasım'da.",
  },
  {
    date: "2026-11-30",
    policyRate: 36,
    konut: {
      min: 2.85,
      avg: 3.45,
      source:
        "Akbank (en uygun, 1.000.000 TL / 120 ay, 30 Kasım), Hesapkurdu.com piyasa ortalaması (27 Kasım)",
    },
    ihtiyac: {
      min: 2.49,
      avg: 3.43,
      source:
        "GSPara ve Fenerpara (en uygun, 100.000 TL / 12 ay, 30 Kasım), Hesapkurdu.com piyasa ortalaması (27 Kasım)",
    },
    tasit: {
      min: 3.14,
      avg: 3.73,
      source:
        "Vakıf Katılım (en uygun taşıt finansmanı, 200.000 TL / 48 ay, 30 Kasım), Hesapkurdu.com piyasa ortalaması (27 Kasım)",
    },
    nextPpkDate: "2026-12-10",
    note:
      "TCMB politika faizi %36'da; sonraki PPK 10 Aralık, Kasım enflasyonu 3 Aralık Perşembe 10:00'da (Aralık kira artış tavanı aynı veriyle belli olacak). Kasım TÜFE beklentileri: TCMB Piyasa Katılımcıları Anketi %1,09, AA Finans anketi (27 Kasım, 20 ekonomist) ortalama %1,13 (aralık %0,80-1,80), Bloomberg HT anketi medyanı %1,10; AA Finans'ta yıllık beklenti %30,10, yıl sonu %29,94. Kredio hesabıyla Kasım %1,09 gelirse Aralık kira tavanı ~%31,13. Vitrin: konutta Akbank %3,15'ten %2,85'e inerek listenin başına geçti (Kuveyt Türk %2,87, Ziraat Bankası ve Ziraat Katılım %2,89); Garanti BBVA Kasım başındaki %3,13'ten %2,99'a inmiş (değişikliğin tarihi belirtilmemiş). İhtiyaçta GSPara ve Fenerpara %2,49 ile önde; QNB %2,84, getirfinans %2,89, Odeabank %3,05'ten %2,99'a indi, Alternatif Bank %2,99'dan %3,29'a, Akbank %3,59'dan %3,69'a çıktı; Kuveyt Türk %3,47 ve Enpara %3,59'da değişmedi. Taşıtta Vakıf Katılım %3,14, Kuveyt Türk %3,24; Ziraat Bankası, ING, Dünya Katılım ve Garanti BBVA %3,29. Hesapkurdu ortalaması (27 Kasım) konutta %3,52'den %3,45'e, ihtiyaçta %3,47'den %3,43'e, taşıtta %3,76'dan %3,73'e indi. TCMB haftalık verisine göre (26 Kasım'da yayımlandı) 20 Kasım haftasında konut kredisi %41,40 (+5 baz puan), ihtiyaç %59,26 (-75 baz puan), taşıt %42,03 (+26 baz puan), TL ticari kredi %51,73 (+274 baz puan), TL mevduat %41,62 (-6 baz puan); değişimler 13 Kasım kaydıyla tutarlı. Sonraki haftalık veri 3 Aralık'ta.",
  },
];

export function latestRates(): RateSnapshot {
  return RATE_HISTORY[RATE_HISTORY.length - 1];
}

export function formatRateDate(iso: string): string {
  return new Date(iso).toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
