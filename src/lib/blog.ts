/**
 * Blog yazılarının tek kaynağı.
 *
 * Her yazının kendi `src/app/blog/<slug>/page.tsx` dosyası var; başlık,
 * açıklama ve tarih burada tutulur ki hem yazının metadata'sı hem blog
 * dizini hem de sitemap aynı veriden beslensin.
 */

import { OG_IMAGES } from "@/lib/site";

export interface BlogPost {
  slug: string;
  title: string;
  /** Meta description ve dizin özeti */
  description: string;
  /** ISO tarih — sitemap ve sıralama için */
  date: string;
  /** Okuma süresi, dakika */
  readingMinutes: number;
  category: "Kredi" | "Konut" | "Bütçe";
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "aralik-2026-kira-artis-orani-ne-olacak",
    title:
      "Aralık 2026 kira artış oranı ne olacak? Hesabımız %31,13 diyor — Kasım enflasyonu ne gelirse gelsin tavan %31,09-31,24 aralığında",
    description:
      "Aralık'ta yenilenen kira sözleşmelerinin yasal tavanı 3 Aralık Perşembe açıklanacak Kasım enflasyonuyla belli olacak. TÜFE endeksinden kendi hesabımız: TCMB anketindeki %1,09 beklentiyle tavan %31,13. AA Finans ve Bloomberg HT beklentileri, senaryo tablosu, yıllık enflasyonun neden yeniden %30'u aşabileceği, 20.000-40.000 TL kiralar için tutarlar ve Ocak 2027 için ilk tahmin.",
    date: "2026-11-30",
    readingMinutes: 5,
    category: "Konut",
  },
  {
    slug: "konut-kredisi-faiz-oranlari-kasim-sonu-2026",
    title:
      "Konut kredisi faiz oranları Kasım sonu 2026: Akbank %2,85 ile listenin başına geçti, Garanti BBVA %2,99'a indi — ortalama %3,45'e geriledi",
    description:
      "1.000.000 TL / 120 ay için 13 bankanın 30 Kasım konut kredisi oranları, taksit ve toplam geri ödemeleri: Akbank %2,85, Kuveyt Türk %2,87, Ziraat %2,89, ICBC Turkey %3,83. Akbank'ın 0,30 puanlık indirimi 10 yılda 332 bin TL ediyor; en uygun ile ortalama arasındaki fark, vade seçimi, 10 Aralık faiz kararını beklemenin hesabı ve TCMB'nin haftalık verisi — Kredio hesaplayıcısıyla.",
    date: "2026-11-30",
    readingMinutes: 6,
    category: "Konut",
  },
  {
    slug: "bddk-ikinci-konut-kredisi-yuzde-75-kurali-degisti",
    title:
      "BDDK ikinci ev için konut kredisi kuralını değiştirdi: tek evi olan artık %90'a kadar kredi alabiliyor, %75 kesinti iki ve üzeri ev sahiplerine kaldı",
    description:
      "BDDK'nın 19 Kasım 2026 tarihli 11604 sayılı kararıyla konut kredisinde kredi/değer oranının %75 azaltılması yalnız kendisi, eşi ve 18 yaş altı çocuklarıyla birlikte en az iki konutu olanlara uygulanacak. 5 milyon TL'lik A sınıfı bir evde azami kredi 1.125.000 TL'den 4.500.000 TL'ye çıkıyor. Karar metninde ne var, hisseli tapu ve riskli yapı nasıl sayılıyor, peşinat ve taksit üzerinden örnekler — Kredio hesaplayıcısıyla.",
    date: "2026-11-23",
    readingMinutes: 6,
    category: "Konut",
  },
  {
    slug: "kredi-karti-asgari-odeme-100-200-bin-tl-limit-yuzde-30",
    title:
      "Kredi kartında asgari ödeme yine değişti: 100-200 bin TL limitli kartlarda %40'tan %30'a — aylık yük azalıyor, borç ne kadar uzuyor?",
    description:
      "BDDK'nın 19 Kasım 2026 tarihli 11605 sayılı kararıyla kredi kartı asgari ödemesi üç kademeye çıktı: 100.000 TL ve altı limitte %20, 100.000-200.000 TL'de %30, 200.000 TL üstünde %40. 150.000 TL borçta yalnız asgari ödeyenin faiz ve vergisi 20.818 TL'den 29.104 TL'ye, kapanış süresi 30 aydan 44 aya çıkıyor. Kim etkileniyor, ne zaman başlıyor, sabit ödeme ve ihtiyaç kredisi seçenekleri — Kredio hesaplayıcısıyla.",
    date: "2026-11-23",
    readingMinutes: 5,
    category: "Kredi",
  },
  {
    slug: "tcmb-enflasyon-raporu-kasim-2026-yil-sonu-tahmini",
    title:
      "TCMB Enflasyon Raporu: yıl sonu tahmini %29,5'e, 2027 ara hedefi %21'e çıktı — Aralık'ta faiz indirimi hâlâ masada mı, kredi taksitine ne demek?",
    description:
      "Merkez Bankası 12 Kasım'daki yılın son Enflasyon Raporu'nda 2026 tahminini %28'den %29,5'e, 2027 ara hedefini %15'ten %21'e yükseltti; Karahan güncellemenin gevşeme sinyali olmadığını söyledi. Petrol ve gıda varsayımlarında ne değişti, ING ve Deutsche Bank neden hâlâ 10 Aralık'ta 100 baz puan indirim, Goldman Sachs neden sabit bekliyor, 6 Kasım haftası TCMB kredi faizleri ve olası bir indirimin konut, ihtiyaç ve taşıt taksitine etkisi — Kredio hesaplayıcısıyla.",
    date: "2026-11-16",
    readingMinutes: 6,
    category: "Kredi",
  },
  {
    slug: "tasit-kredisi-faiz-oranlari-kasim-2026",
    title:
      "Taşıt kredisi faiz oranları Kasım 2026: TCMB büyüme sınırını %3,5'e çıkardı, TEB ve Garanti %3,29'a indi — ama piyasa ortalaması Ekim'den bu yana yükseldi",
    description:
      "200.000 TL / 48 ay için 14 taşıt kredisi teklifi KKDF ve BSMV dahil: Vakıf Katılım %3,14, Kuveyt Türk %3,24, beş banka %3,29, QNB %4,72. Ekim'e göre ne değişti, piyasa ortalaması neden %3,61'den %3,76'ya çıktı, TCMB'nin 11 Kasım'da ihtiyaç ve taşıt kredilerinde sekiz haftalık büyüme sınırını gevşetmesi ne anlama geliyor, araç değerine göre kredi kademeleri ve vadeyi kısaltmanın toplam maliyete etkisi.",
    date: "2026-11-16",
    readingMinutes: 6,
    category: "Kredi",
  },
  {
    slug: "kasim-2026-kira-artis-orani-aciklandi",
    title:
      "Kasım 2026 kira artış oranı %31,23 açıklandı: Ekim enflasyonu beklentiyi aştı (%2,58), Aralık tavanı için hesabımız ~%31,14",
    description:
      "TÜİK Ekim enflasyonunu açıkladı: aylık %2,58 (anket beklentisi %2,11), yıllık %29,77, 12 aylık ortalama %31,23. Kasım'da yenilenen kira sözleşmelerinin yasal tavanı Ekim'deki %31,49'dan 0,26 puan geriledi. Tahminimiz %31,17 neden 0,06 puan aşağıda kaldı, 20.000-40.000 TL kiralar için yeni tutarlar, Kasım enflasyonu senaryolarıyla Aralık tavanı ve yıllık enflasyonun Kasım'da neden yeniden %30'u aşabileceği.",
    date: "2026-11-09",
    readingMinutes: 6,
    category: "Konut",
  },
  {
    slug: "ihtiyac-kredisi-faiz-oranlari-kasim-2026",
    title:
      "İhtiyaç kredisi faiz oranları Kasım 2026: GSPara ve Fenerpara %2,49 ile listenin başında — ama 24-36 ay vadede en ucuz teklif yine Enpara",
    description:
      "100.000 TL / 12 ay için 30 teklifin Kasım oranları ve KKDF-BSMV dahil taksitleri: GSPara ve Fenerpara %2,49, Enpara %2,79, QNB %2,84, Ziraat Katılım %4,99. Vade uzayınca sıralama neden değişiyor, en uygun ile ortalama arasındaki fark 12 ayda 8.439 TL, 36 ayda 19.882 TL; Ekim enflasyonunun beklentiyi aşmasından sonra Aralık indirimi için beklemeye değer mi — Kredio hesaplayıcısıyla.",
    date: "2026-11-09",
    readingMinutes: 6,
    category: "Kredi",
  },
  {
    slug: "tcmb-ppk-ozeti-aralik-faiz-indirimi-ekim-enflasyonu",
    title:
      "TCMB toplantı özeti çıktı, Ekim enflasyonu yarın: Aralık'ta yeni indirim gelir mi? Kurumların çoğu %35 bekliyor, ihtiyaç kredisi ortalaması %3,37'ye indi",
    description:
      "Merkez Bankası 22 Ekim toplantısının özetinde ana eğilimdeki gerilemeyi 'teyit etti' ama Ekim enflasyonunun yükseleceği uyarısını yaptı. 3 Kasım'daki veri için beklentiler (%2,11-2,40), kurumların 10 Aralık tahminleri, Ekim indiriminin iki haftada kredi vitrinine ne kadar yansıdığı ve Aralık'ta bir indirim daha gelirse taksitlerin ne kadar değişeceği — Kredio hesaplayıcısıyla.",
    date: "2026-11-02",
    readingMinutes: 6,
    category: "Kredi",
  },
  {
    slug: "konut-kredisi-faiz-oranlari-kasim-2026",
    title:
      "Konut kredisi faiz oranları Kasım 2026: faiz indiriminden sonra vitrinde yalnız TEB oynadı, en düşük oran yine %2,87 — 1 milyon TL'de bankalar arası fark 1,08 milyon TL",
    description:
      "1.000.000 TL / 120 ay için 13 bankanın Kasım başı konut kredisi oranları, taksit ve toplam geri ödemeleri: Kuveyt Türk %2,87, Ziraat %2,89, ICBC Turkey %3,83. Ekim'e göre ne değişti, TCMB'nin 100 baz puanlık indirimi konut vitrinine neden yansımadı, Aralık'ta bir indirim daha gelirse taksit ne olur ve bugün çekip sonra refinansman yapmanın hesabı.",
    date: "2026-11-02",
    readingMinutes: 6,
    category: "Konut",
  },
  {
    slug: "tcmb-22-ekim-karari-faiz-yuzde-36-kredi-faizleri",
    title:
      "TCMB faizi %36'ya indirdi: ilk haftada vitrinde ne değişti? Enpara ihtiyaçta %2,79'a indi, konut ortalaması %3,52'ye geriledi, taşıt ortalaması yükseldi",
    description:
      "Merkez Bankası 22 Ekim'de politika faizini 100 baz puan indirdi. Karar metninde ne var, indirimin ilk dört gününde ihtiyaç, konut ve taşıt kredisi oranlarında ne değişti, 100 baz puan aylık orana çevrilince taksite ne kadar yansır ve 10 Aralık toplantısını beklemek mantıklı mı — Kredio hesaplayıcısıyla KKDF ve BSMV dahil örnekler.",
    date: "2026-10-26",
    readingMinutes: 7,
    category: "Kredi",
  },
  {
    slug: "kasim-2026-kira-artis-orani-ne-olacak",
    title:
      "Kasım 2026 kira artış oranı ne olacak? Hesabımız %31,17 diyor — Ekim enflasyonu ne gelirse gelsin tavan %31,1-31,3 aralığında",
    description:
      "Kasım'da yenilenen kira sözleşmelerinin yasal tavanı 3 Kasım Salı açıklanacak Ekim enflasyonuyla belli olacak. TÜFE endeksinden kendi hesabımız: anket beklentisi %2,11 ile tavan %31,17. Senaryo tablosu, geçen yılın Ekim'i neden tavanı az oynatıyor, 20.000-40.000 TL kiralar için tutarlar ve Aralık için ilk tahmin.",
    date: "2026-10-26",
    readingMinutes: 6,
    category: "Konut",
  },
  {
    slug: "tasit-kredisi-faiz-oranlari-ekim-2026",
    title:
      "Taşıt kredisi faiz oranları Ekim 2026: en düşük %3,14 — vitrindeki %2,99 aslında konut kredisi, 200.000 TL'de bankalar arası fark 165 bin TL",
    description:
      "200.000 TL / 48 ay için 14 taşıt kredisi teklifi KKDF ve BSMV dahil: Vakıf Katılım %3,14 ile lider, QNB %4,72 ile listenin sonunda. Karşılaştırma sitesinde en üstte görünen %2,99'luk teklifin neden taşıt kredisi olmadığı, araç fiyatına göre kredi oranı ve vade kademeleri, vadeyi 48'den 24 aya indirmenin toplam maliyete etkisi ve TCMB'nin haftalık verisindeki oynaklık.",
    date: "2026-10-12",
    readingMinutes: 6,
    category: "Kredi",
  },
  {
    slug: "ihtiyac-kredisi-faiz-oranlari-ekim-2026",
    title:
      "İhtiyaç kredisi faiz oranları Ekim 2026: QNB %2,84 ile lider, 28 banka arasında 100.000 TL'de fark 25 bin TL",
    description:
      "100.000 TL / 12 ay için 28 bankanın Ekim oranları ve KKDF-BSMV dahil taksitleri: QNB %2,84, getirfinans ve Alternatif Bank %2,99, Fibabanka %5,38. 24 ay vadede sıralama neden değişiyor, Kuveyt Türk'ün %2,77'den %3,77'ye çıkan teklifi ne kadar fark ettiriyor, yeni müşteriye %0 kampanyalar kime uygun ve 22 Ekim PPK'sını beklemenin karşılığı.",
    date: "2026-10-12",
    readingMinutes: 6,
    category: "Kredi",
  },
  {
    slug: "tcmb-22-ekim-toplantisi-ne-bekleniyor",
    title:
      "TCMB 22 Ekim'de faizi indirecek mi? Citi, JPMorgan ve anket 100 baz puan diyor, Goldman sabit — kredi çekecekler için üç senaryo",
    description:
      "Eylül'de yıllık enflasyonun %29,73'e inmesiyle 22 Ekim PPK'sında 100 baz puanlık indirim beklentisi güçlendi; Goldman Sachs ise gevşeme için erken olduğunu söylüyor. Kurumların tahminleri, kararı belirleyecek veriler, indirimin ihtiyaç, taşıt ve konut kredisi taksitlerine olası etkisi ve toplantıyı beklemenin gerçekte ne kadar ettiği.",
    date: "2026-10-10",
    readingMinutes: 7,
    category: "Kredi",
  },
  {
    slug: "konut-kredisi-faiz-oranlari-ekim-2026",
    title:
      "Konut kredisi faiz oranları Ekim 2026: en düşük %2,87, en yüksek %3,83 — 1 milyon TL'de bankalar arası fark 10 yılda 1,08 milyon TL",
    description:
      "1.000.000 TL / 120 ay için 13 bankanın Ekim oranları ve taksitleri: Kuveyt Türk %2,87 ile lider, Ziraat ve Ziraat Katılım %2,89, Garanti BBVA ve Akbank Eylül başına göre 0,10-0,11 puan indirdi. Vitrin oranı ile gerçekleşen ortalama arasındaki fark, 22 Ekim öncesi 'beklemek mi, bugün çekip refinansman mı' hesabı ve erken kapama tazminatı dahil örnek.",
    date: "2026-10-10",
    readingMinutes: 7,
    category: "Konut",
  },
  {
    slug: "ekim-2026-kira-artis-orani-aciklandi",
    title:
      "Ekim 2026 kira artış oranı %31,49 açıklandı: tahminimiz %31,5 idi, yıllık enflasyon %30'un altına indi",
    description:
      "TÜİK Eylül enflasyonunu açıkladı: aylık %1,84 (beklenti %2,18), yıllık %29,73, 12 aylık ortalama %31,49. Ekim'de yenilenen kira sözleşmelerinin yasal tavanı Eylül'deki %31,79'dan 0,30 puan geriledi. Tahmin neden bu kez tuttu, manşet enflasyonla kira tavanı arasındaki makas neden 1,76 puana açıldı, 20.000-40.000 TL kiralar için yeni tutarlar ve Kasım-Aralık için güncellenmiş tahmin.",
    date: "2026-10-05",
    readingMinutes: 6,
    category: "Konut",
  },
  {
    slug: "bddk-kredi-karti-asgari-odeme-esigi-100-bin-tl",
    title:
      "BDDK kart asgari ödeme eşiğini 100.000 TL'ye çıkardı: limiti 50-100 bin TL arası kartlarda %40 yerine %20 — 80.000 TL borçta faiz 11.103 TL'den 25.785 TL'ye çıkıyor",
    description:
      "BDDK'nın 1 Ekim tarihli 11582 sayılı kararıyla limiti 50.000-100.000 TL arasındaki kartlarda asgari ödeme oranı dönem borcunun %40'ından %20'sine iniyor. Aylık yük yarıya düşüyor ama sadece asgariyi ödeyenin borcu 28 ay yerine 74 ayda kapanıyor ve vergiler dahil faiz 2,3 katına çıkıyor. Üç kart borcu için hesap, sabit ödeme ve ihtiyaç kredisiyle karşılaştırma, ayrıca cep telefonu kredisi vade sınırları.",
    date: "2026-10-05",
    readingMinutes: 7,
    category: "Kredi",
  },
  {
    slug: "tasit-kredisi-faiz-oranlari-eylul-sonu-2026",
    title:
      "Taşıt kredisi faiz oranları Eylül sonu 2026: vitrinde %2,99 dururken TCMB verisinde gerçekleşen ortalama neden %45,54'e sıçradı?",
    description:
      "Karşılaştırma sitelerinde taşıt kredisi en uygun teklifi %2,99 ile Dünya Katılım'da ve piyasa ortalaması haftalardır %3,6 civarında sakin. Ama TCMB'nin haftalık bankacılık verisine göre taşıt kredisinde gerçekten kullandırılan kredilerin ağırlıklı ortalama faizi tek haftada 501 baz puan birden artarak %45,54'e çıktı. İki rakamın neden bu kadar farklı olduğunu, vitrin ile gerçekleşen oran arasındaki farkı ve 300.000 TL'lik örnek kredide banka seçiminin maliyetini anlatıyoruz.",
    date: "2026-09-28",
    readingMinutes: 7,
    category: "Kredi",
  },
  {
    slug: "tcmb-repo-faizi-nedir-kredi-faizine-etkisi",
    title:
      "TCMB repo faizi nedir, kredi faizinizi nasıl etkiler? PPK toplantısı olmadan süren 'örtülü' gevşemenin perde arkası",
    description:
      "Merkez Bankası'nın ilan ettiği politika faizi 23 Temmuz'dan beri %37'de sabit. Ama 23 Ağustos'ta haftalık repo ihalelerine dönüşü ve 17 Eylül'de aldığı ek likidite tedbirleri, PPK kararı olmadan bankaların fonlama maliyetini kademeli düşürüyor. Repo faizinin ne olduğunu, faiz koridorunu ve bu 'gizli' gevşemenin kredi faizlerine neden 22 Ekim'i beklemeden yansıyabileceğini anlatıyoruz.",
    date: "2026-09-28",
    readingMinutes: 7,
    category: "Kredi",
  },
  {
    slug: "ekim-2026-kira-artis-orani-ne-olacak",
    title:
      "Ekim 2026 kira artış oranı ne olacak? Tahmin %31,5 — 5 Ekim'de kesinleşecek",
    description:
      "Ekim'de yenilenecek kira sözleşmelerinin yasal tavanı, TÜİK'in 5 Ekim Pazartesi açıklayacağı Eylül enflasyonuyla belli olacak. TÜFE endeksinden kendi hesabımızla yaptığımız tahmin %31,5; Eylül aylık enflasyonu %1 ile %3 arasında nereye gelirse gelsin tavan %31,4-31,6 bandında kalıyor. Neden bu kadar az oynadığını, Kasım ve Aralık için ilk tahminleri ve 25.000 TL'lik kira için örnek hesabı anlatıyoruz.",
    date: "2026-09-22",
    readingMinutes: 6,
    category: "Konut",
  },
  {
    slug: "ihtiyac-kredisi-faiz-oranlari-eylul-sonu-2026",
    title:
      "İhtiyaç kredisi faiz oranları Eylül sonu 2026: %1,99 artık 50.000 TL'ye kadar, 100.000 TL'de en uygun teklif %2,79",
    description:
      "Ağustos'tan beri listenin başındaki Kuveyt Türk'ün %1,99'luk teklifi 20 Eylül itibarıyla yalnızca 50.000 TL'ye kadar geçerli; 100.000 TL / 12 ay için en uygun oran %2,79 ile Alternatif Bank, QNB %2,84 ile ikinci. Değişimin taksite etkisi, krediyi iki bankaya bölme hesabı, kamu bankalarının ihtiyaç kredisinde neden pahalı olduğu ve TCMB'nin %64'e çıkan gerçekleşen ortalaması.",
    date: "2026-09-22",
    readingMinutes: 7,
    category: "Kredi",
  },
  {
    slug: "tcmb-10-eylul-karari-faiz-sabit-ilk-indirim-ne-zaman",
    title:
      "TCMB 10 Eylül'de faizi %37'de sabit tuttu: karar metninde ne değişti, ilk indirim 22 Ekim'de mi?",
    description:
      "Merkez Bankası beklentilere paralel politika faizini %37'de bıraktı; metinde 'ana eğilim geriliyor, iç talep zayıf' vurgusu yeni. Ekonomistler ilk indirim için 22 Ekim'i işaret ediyor, yıl sonu beklentisi %35. Kararın konut, ihtiyaç ve taşıt kredisi taksitlerine etkisini ve beklemenin maliyetini rakamlarla hesapladık.",
    date: "2026-09-16",
    readingMinutes: 7,
    category: "Kredi",
  },
  {
    slug: "kredi-karti-faiz-oranlari-eylul-2026",
    title:
      "Kredi kartı faiz oranları Eylül 2026: %3,25-%4,25 kademeleri ve asgari ödemenin gerçek maliyeti",
    description:
      "TCMB'nin Eylül tarifesinde kredi kartı azami faizi değişmedi: dönem borcuna göre aylık %3,25, %3,75 ve %4,25; nakit avansta %4,25. Faize eklenen KKDF ve BSMV ile gerçek maliyeti, sadece asgari ödeyenin borcunu kaç ayda kapattığını ve ihtiyaç kredisiyle kapatmanın ne zaman mantıklı olduğunu hesapladık.",
    date: "2026-09-16",
    readingMinutes: 6,
    category: "Bütçe",
  },
  {
    slug: "ovp-2027-2029-enflasyon-tahmini-kredi-faizi-kira-artisi",
    title:
      "Yeni OVP açıklandı: 2026 enflasyon tahmini %28,4 — kredi faizi ve kira artışı için ne anlama geliyor?",
    description:
      "6 Eylül'de açıklanan 2027-2029 Orta Vadeli Programı, yıl sonu enflasyon tahminini %16'dan %28,4'e çıkardı; tek haneli hedef 2029'a kaldı. Bu patikanın TCMB faizi, kredi taksitleri ve kira artış tavanı için anlamını rakamlarla anlatıyoruz.",
    date: "2026-09-07",
    readingMinutes: 7,
    category: "Kredi",
  },
  {
    slug: "konut-kredisi-faiz-oranlari-eylul-2026",
    title:
      "Konut kredisi faiz oranları Eylül 2026: %2,65'lik teklif listeden çıktı, en düşük oran %2,87",
    description:
      "Ağustos'u %2,65 ile lider bitiren İş Bankası karşılaştırma listelerinde %3,10'a döndü; 6 Eylül itibarıyla en uygun konut kredisi %2,87 ile Kuveyt Türk'te, Ziraat %2,89 ile hemen arkasında. 0,22 puanın taksite etkisi, banka banka tablo ve 10 Eylül PPK öncesi beklentiler.",
    date: "2026-09-07",
    readingMinutes: 6,
    category: "Konut",
  },
  {
    slug: "eylul-2026-kira-artis-orani-aciklandi",
    title:
      "Eylül 2026 kira artış oranı %31,79 açıklandı: tahminden neden yüksek geldi?",
    description:
      "TÜİK'in 3 Eylül'de açıkladığı Ağustos enflasyonuyla Eylül'de yenilenen kira sözleşmelerinin yasal tavanı %31,79 oldu. Beklenti %30,98'di; farkın nedeni, Ağustos'a göre değişim ve örnek hesap.",
    date: "2026-09-03",
    readingMinutes: 5,
    category: "Konut",
  },
  {
    slug: "eylul-2026-kira-artis-orani-ne-olacak",
    title:
      "Eylül 2026 kira artış oranı ne olacak? TÜİK'in açıklayacağı tarih ve tahmin",
    description:
      "Eylül'de sözleşmesi yenilenecek kiralar için yasal artış tavanı, TÜİK'in 3 Eylül'de açıklayacağı Ağustos enflasyonuna bağlı. Şimdiki tahmin %30,98 — resmileşince ne değişir?",
    date: "2026-08-31",
    readingMinutes: 5,
    category: "Konut",
  },
  {
    slug: "ihtiyac-kredisi-faiz-oranlari-agustos-sonu-2026",
    title:
      "İhtiyaç kredisi faiz oranları Ağustos sonu 2026: en uygun teklif %1,99",
    description:
      "Ağustos 2026'nın son haftasında ihtiyaç kredisinde en uygun teklif %1,99 ile Kuveyt Türk'te. Piyasa ortalaması, KKDF/BSMV'nin gerçek maliyete etkisi ve bankalar arası fark.",
    date: "2026-08-31",
    readingMinutes: 5,
    category: "Kredi",
  },
  {
    slug: "ilk-evim-1-20-faizli-konut-kredisi-son-durum",
    title: "İlk Evim %1,20 faizli konut kredisi çıktı mı? Son durum ve beklenen şartlar",
    description:
      "Devlet destekli %1,20 faizli konut kredisi henüz başvuruya açılmadı. Beklenen faiz, vade, limit ve şartların ne olduğunu, açıklanan ile kesinleşen arasındaki farkı net biçimde ayırıyoruz.",
    date: "2026-08-26",
    readingMinutes: 6,
    category: "Konut",
  },
  {
    slug: "konut-kredisinde-en-dusuk-faiz-agustos-sonu-2026",
    title: "Konut kredisinde liderlik değişti: en düşük faiz %2,65'e indi",
    description:
      "Ağustos ayı boyunca konut kredisinde en uygun teklif katılım bankalarındaydı. Şimdi İş Bankası %2,65 ile öne geçti. Bu değişim ne anlama geliyor, hangi bankalar hâlâ yakın takipte?",
    date: "2026-08-24",
    readingMinutes: 5,
    category: "Konut",
  },
  {
    slug: "kredi-karti-borcu-taksit-mi-tek-cekim-mi",
    title: "Kredi kartı borcunu kapatırken taksit mi, tek çekim mi mantıklı?",
    description:
      "Elinize toplu para geçtiğinde kredi kartı borcunu tek seferde mi kapatmalı, yoksa asgari ödeyip elinizde nakit mi tutmalısınız? Asgari ödemenin gerçek maliyetini ve doğru kararın nasıl verileceğini anlatıyoruz.",
    date: "2026-08-24",
    readingMinutes: 6,
    category: "Bütçe",
  },
  {
    slug: "tcmb-10-eylul-toplantisi-ne-bekleniyor",
    title: "TCMB 10 Eylül'de ne yapar? Kredi faizine olası etkisi",
    description:
      "Merkez Bankası Ağustos'ta toplantı yapmadı, gözler 10 Eylül'deki PPK kararında. Faiz sabit kalırsa, indirilirse ya da artırılırsa konut/ihtiyaç/taşıt kredisi faizlerinde ne değişir?",
    date: "2026-08-17",
    readingMinutes: 5,
    category: "Kredi",
  },
  {
    slug: "bddk-kredi-karti-limit-guncellemesi",
    title: "BDDK'nın yeni kuralı: kredi kartı limitiniz neden düşebilir?",
    description:
      "Bankalar, tüm kart hamillerinin limitlerini 1 Ocak 2027'ye kadar gelirleriyle uyumlu hale getirecek. 400.000 TL üzeri toplam limiti olup az kullananları neler bekliyor?",
    date: "2026-08-17",
    readingMinutes: 5,
    category: "Bütçe",
  },
  {
    slug: "kira-artis-orani-agustos-2026",
    title: "Ağustos 2026 kira artış oranı %31,90: nasıl hesaplanır?",
    description:
      "TÜİK'in açıkladığı TÜFE 12 aylık ortalamaya göre Ağustos 2026'da yenilenen kira sözleşmelerinde uygulanabilecek yasal tavan %31,90 oldu. Hangi oranın esas alındığını ve hesabı anlatıyoruz.",
    date: "2026-08-10",
    readingMinutes: 5,
    category: "Konut",
  },
  {
    slug: "tasit-kredisi-faiz-oranlari-agustos-2026",
    title: "Taşıt kredisi faiz oranları Ağustos 2026: hangi banka en avantajlı?",
    description:
      "Taşıt kredisinde piyasa ortalaması ve en uygun teklifler, KKDF/BSMV'nin taşıt kredisini nasıl pahalılaştırdığı ve taksit hesabında dikkat edilmesi gerekenler.",
    date: "2026-08-10",
    readingMinutes: 6,
    category: "Kredi",
  },
  {
    slug: "konut-kredisinde-kredi-tutari-nasil-belirleniyor",
    title: "Konut kredisinde kredi tutarı nasıl belirleniyor? BDDK'nın yeni kuralı",
    description:
      "BDDK'nın Ocak 2026'da yürürlüğe koyduğu düzenlemeyle konut kredisi tutarı artık evin yeni ya da ikinci el olmasına değil bedeline, enerji sınıfına ve yapım yılına göre belirleniyor.",
    date: "2026-08-04",
    readingMinutes: 6,
    category: "Konut",
  },
  {
    slug: "tcmb-faizi-sabit-konut-kredisi-neden-dusuk",
    title: "TCMB faizi %37'de sabit, konut kredisi faizi neden hâlâ %3'ün altında?",
    description:
      "Merkez Bankası politika faizini 23 Temmuz'da %37'de sabit tuttu ama konut kredisi faizleri %2,84-3,66 bandında seyrediyor. Aradaki makasın nedeni ve 10 Eylül'deki toplantıda izlenmesi gerekenler.",
    date: "2026-08-04",
    readingMinutes: 5,
    category: "Kredi",
  },
  {
    slug: "ara-odeme-vadeyi-ne-kadar-dusurur",
    title: "Ara ödeme kredi vadesini ne kadar düşürür?",
    description:
      "Kredinize yapacağınız ara ödemenin vadeyi kaç ay kısalttığını ve faizden ne kadar tasarruf ettirdiğini gerçek rakamlarla gösteriyoruz.",
    date: "2026-08-02",
    readingMinutes: 6,
    category: "Kredi",
  },
  {
    slug: "kkdf-ve-bsmv-nedir",
    title: "KKDF ve BSMV nedir, kredinizi ne kadar pahalılaştırır?",
    description:
      "İhtiyaç kredisinde ilan edilen faiz ile ödediğiniz gerçek maliyet arasındaki farkın sebebi bu iki vergi. Nasıl hesaplandığını açıklıyoruz.",
    date: "2026-08-02",
    readingMinutes: 5,
    category: "Kredi",
  },
  {
    slug: "kredi-taksiti-nasil-hesaplanir",
    title: "Kredi taksiti nasıl hesaplanır? Annüite formülü",
    description:
      "Bankaların kullandığı eşit taksit formülünü adım adım açıklıyoruz. Neden ilk yıllarda taksitinizin çoğu faize gidiyor?",
    date: "2026-08-01",
    readingMinutes: 7,
    category: "Kredi",
  },
  {
    slug: "erken-kapama-cezasi-ne-kadar",
    title: "Erken kapama cezası ne kadar? Yasal tavan ve hesabı",
    description:
      "Kredinizi erken kapatırsanız banka ne kadar tazminat isteyebilir? Kanunun belirlediği %1 ve %2 sınırları ve ne zaman mantıklı olduğu.",
    date: "2026-08-01",
    readingMinutes: 5,
    category: "Kredi",
  },
  {
    slug: "vade-uzatmak-mantikli-mi",
    title: "Vadeyi uzatmak mantıklı mı? Taksit düşer, maliyet artar",
    description:
      "Aynı kredide 60 ay ile 120 ay arasındaki fark sandığınızdan büyük. Vade uzatmanın gerçek bedelini rakamlarla karşılaştırıyoruz.",
    date: "2026-07-30",
    readingMinutes: 6,
    category: "Kredi",
  },
  {
    slug: "amortisman-tablosu-nasil-okunur",
    title: "Amortisman tablosu nasıl okunur?",
    description:
      "Ödeme planındaki anapara, faiz ve kalan bakiye sütunlarının ne anlama geldiğini ve tablodan hangi kararları çıkarabileceğinizi anlatıyoruz.",
    date: "2026-07-30",
    readingMinutes: 5,
    category: "Kredi",
  },
  {
    slug: "kira-mi-ev-mi",
    title: "Kira mı ödemeli, ev mi almalı? Kararın matematiği",
    description:
      "\"Kira ödemek paraya yazık\" sözü ne kadar doğru? Kararı belirleyen iki sayıyı ve kesişim noktasının nasıl bulunduğunu açıklıyoruz.",
    date: "2026-07-28",
    readingMinutes: 8,
    category: "Konut",
  },
  {
    slug: "ev-alirken-pesinat-disinda-gereken-nakit",
    title: "Ev alırken peşinat dışında ne kadar nakit gerekir?",
    description:
      "Tapu harcı, emlakçı komisyonu, ekspertiz, DASK ve taşınma. Peşinatı denkleştirdiğinizde biten değil, başlayan masraflar.",
    date: "2026-07-28",
    readingMinutes: 6,
    category: "Konut",
  },
  {
    slug: "konut-kredisinde-pesinat-ne-kadar-olmali",
    title: "Konut kredisinde peşinat ne kadar olmalı?",
    description:
      "Yüksek peşinat mı, elde nakit tutmak mı? Peşinat oranının taksite ve toplam faize etkisini karşılaştırmalı olarak inceliyoruz.",
    date: "2026-07-26",
    readingMinutes: 6,
    category: "Konut",
  },
  {
    slug: "kredi-notu-faizi-nasil-etkiler",
    title: "Kredi notu faizi nasıl etkiler?",
    description:
      "Findeks notunuzun bankanın teklif ettiği orana etkisi ve küçük bir faiz farkının uzun vadede ne kadara mal olduğu.",
    date: "2026-07-26",
    readingMinutes: 5,
    category: "Bütçe",
  },
  {
    slug: "gelirin-yuzde-kaci-taksite-gitmeli",
    title: "Gelirinizin yüzde kaçı taksite gitmeli?",
    description:
      "Bankalar %50'ye kadar onay veriyor ama bu sizin için güvenli sınır mı? Borç/gelir oranını nasıl belirlemeniz gerektiğini anlatıyoruz.",
    date: "2026-07-24",
    readingMinutes: 5,
    category: "Bütçe",
  },
  {
    slug: "ara-odeme-mi-yatirim-mi",
    title: "Elinize toplu para geçti: krediyi mi kapatmalı, yatırım mı?",
    description:
      "Ara ödeme her zaman doğru karar değil. Kredinizin efektif maliyetiyle alternatif getiriyi karşılaştırarak nasıl karar vereceğinizi gösteriyoruz.",
    date: "2026-07-24",
    readingMinutes: 6,
    category: "Bütçe",
  },
];

export function getPost(slug: string): BlogPost {
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  // Yazı dosyası varken kayıt yoksa bu bir programlama hatasıdır; build'de patlasın.
  if (!post) throw new Error(`Blog kaydı bulunamadı: ${slug}`);
  return post;
}

/** Yazı sayfalarının metadata'sını tek kaynaktan üretir. */
export function postMetadata(slug: string) {
  const post = getPost(slug);
  const url = `/blog/${slug}`;
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      images: OG_IMAGES,
      type: "article" as const,
      title: `${post.title} | Kredio.co`,
      description: post.description,
      url,
      publishedTime: post.date,
    },
  };
}

/** Yeniden eskiye sıralı liste. */
export const SORTED_POSTS = [...BLOG_POSTS].sort((a, b) =>
  b.date.localeCompare(a.date),
);

/** Bir yazıya, aynı kategoriden en fazla üç öneri. */
export function relatedPosts(slug: string, limit = 3): BlogPost[] {
  const post = getPost(slug);
  if (!post) return [];
  const sameCategory = SORTED_POSTS.filter(
    (p) => p.slug !== slug && p.category === post.category,
  );
  const others = SORTED_POSTS.filter(
    (p) => p.slug !== slug && p.category !== post.category,
  );
  return [...sameCategory, ...others].slice(0, limit);
}
