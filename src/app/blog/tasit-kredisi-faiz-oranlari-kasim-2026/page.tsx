import type { Metadata } from "next";
import { PostLayout, PostTable, ToolCallout } from "@/components/BlogLayout";
import { getPost, postMetadata } from "@/lib/blog";

const SLUG = "tasit-kredisi-faiz-oranlari-kasim-2026";
export const metadata: Metadata = postMetadata(SLUG);

const SOURCES = [
  {
    label:
      "Taşıt kredisi faiz oranları, 200.000 TL / 48 ay karşılaştırması (16 Kasım 2026, ortalama 13 Kasım) — Hesapkurdu.com",
    url: "https://www.hesapkurdu.com/tasit-kredisi",
  },
  {
    label:
      "TCMB'den kredi büyümesine yeni ayar: ihtiyaç, taşıt ve KOBİ kredilerinde sınır yükseldi (11 Kasım 2026, duyuru 2026-49) — CNBC-e",
    url: "https://www.cnbce.com/piyasalar/merkez-bankasindan-kredi-buyumesine-yeni-ayar-ihtiyac-ve-tasit-kredilerinde-sinir-yukseldi-h41610",
  },
  {
    label:
      "TCMB kredi büyüme sınırlarını yükseltti: ihtiyaç ve KOBİ kredilerinde ne değişti? (11 Kasım 2026) — BS Finans",
    url: "https://bsfinans.com/tcmb-kredi-buyume-sinirlari-11-kasim-2026/",
  },
  {
    label:
      "Konut kredisi sınırı değişmedi, dört kredi türünde artış (Kasım 2026) — Ekonomi Politikası",
    url: "https://ekonomipolitikasi.com.tr/konut-kredisi-siniri-degismedi-dort-kredi-turunde-artis/",
  },
  {
    label:
      "Konut kredisi faizi %41,33'e geriledi, stok 855 milyar TL — TCMB haftalık verisi, 6 Kasım haftası (14 Kasım 2026) — Türk Emlak Haber Ajansı",
    url: "https://www.emlakhaberajansi.com/konut-kredisi-faizi-yuzde-4133e-geriledi-stok-855-milyar-tl.html",
  },
  {
    label:
      "TCMB — Kredi Faiz Oranları (Haftalık Akım, Ağırlıklı Ortalama), resmi istatistik sayfası",
    url: "https://www.tcmb.gov.tr/wps/wcm/connect/TR/TCMB+TR/Main+Menu/Istatistikler/Faiz+Istatistikleri/Haftalik/Kredi+Faiz+Oranlari/",
  },
];

export default function Page() {
  return (
    <PostLayout post={getPost(SLUG)} sources={SOURCES}>
      <p>
        Taşıt kredisinde Kasım&apos;ın ortasında iki haber var. Birincisi
        vitrinde: 200.000 TL / 48 ay için en uygun teklif hâlâ{" "}
        <strong>Vakıf Katılım %3,14</strong>, ama TEB ve Garanti BBVA
        oranlarını <strong>%3,29</strong>&apos;a indirdi; bu oranda artık
        beş banka var. İkincisi Merkez Bankası&apos;ndan: 11 Kasım&apos;da
        ihtiyaç ve taşıt kredilerinde sekiz haftalık{" "}
        <strong>büyüme sınırı %3&apos;ten %3,5&apos;e</strong>{" "}çıkarıldı.
        Buna karşın Hesapkurdu&apos;nun piyasa ortalaması Ekim başındaki
        %3,61&apos;den <strong>%3,76</strong>&apos;ya yükseldi. Bu yazı{" "}
        <a href="/blog/tasit-kredisi-faiz-oranlari-ekim-2026">
          Ekim taşıt kredisi
        </a>{" "}
        yazımızın devamı.
      </p>

      <h2>200.000 TL / 48 ay: Kasım tablosu</h2>
      <PostTable
        head={["Banka", "Aylık faiz / kâr payı", "Aylık taksit", "Toplam ödeme"]}
        rows={[
          ["Vakıf Katılım", "%3,14", "9.566 TL", "459.159 TL"],
          ["Kuveyt Türk", "%3,24", "9.773 TL", "469.098 TL"],
          ["Ziraat Bankası", "%3,29", "9.877 TL", "474.099 TL"],
          ["ING", "%3,29", "9.877 TL", "474.099 TL"],
          ["Dünya Katılım", "%3,29", "9.877 TL", "474.099 TL"],
          ["TEB", "%3,29", "9.877 TL", "474.099 TL"],
          ["Garanti BBVA", "%3,29", "9.877 TL", "474.099 TL"],
          ["Akbank", "%3,40", "10.108 TL", "485.173 TL"],
          ["İş Bankası", "%3,49", "10.298 TL", "494.306 TL"],
          ["Ziraat Katılım", "%3,49", "10.298 TL", "494.306 TL"],
          ["Piyasa ortalaması (13 Kasım)", "%3,76", "10.877 TL", "522.080 TL"],
          ["ICBC Turkey", "%3,99", "11.378 TL", "546.163 TL"],
          ["Halkbank", "%4,04", "11.488 TL", "551.447 TL"],
          ["Emlak Katılım", "%4,29", "12.044 TL", "578.118 TL"],
          ["QNB", "%4,72", "13.019 TL", "624.899 TL"],
        ]}
        note="Oranlar: Hesapkurdu.com, 16 Kasım 2026 (piyasa ortalaması 13 Kasım). Sayfada iki kez listelenen Dünya Katılım teklifi tek satır olarak gösterildi. Taksit ve toplam ödeme Kredio hesaplayıcısıyla KKDF (%15) ve BSMV (%15) dahil hesaplandı; taksitler Hesapkurdu'nun gösterdiğiyle birebir aynı. Hesapkurdu'nun toplam ödeme sütunu her satırda 1.501 TL daha yüksek; bu fark tahsis ücreti gibi bir masraftan geliyor olabilir, sayfada ayrıca açıklanmamış."
      />
      <p>
        Listenin başı ile sonu arasındaki fark değişmedi: Vakıf Katılım ile
        QNB arasında taksit farkı ayda 3.453 TL, 48 ayda toplam{" "}
        <strong>165.740 TL</strong>. En uygun teklifle piyasa ortalaması
        arasındaki fark ise Ekim&apos;de 47.422 TL iken şimdi{" "}
        <strong>62.921 TL</strong>; ortalama yükseldiği için en uygun
        teklifi bulmanın değeri arttı.
      </p>

      <h2>Ekim&apos;e göre ne değişti?</h2>
      <PostTable
        head={["Banka", "12 Ekim", "16 Kasım", "Taksit farkı"]}
        rows={[
          ["TEB", "%3,39", "%3,29", "−210 TL / ay"],
          ["İş Bankası", "%3,59", "%3,49", "−213 TL / ay"],
          ["Garanti BBVA", "%3,34", "%3,29", "−105 TL / ay"],
          ["Piyasa ortalaması", "%3,61", "%3,76", "+323 TL / ay"],
        ]}
        note="200.000 TL / 48 ay, KKDF ve BSMV dahil, Kredio hesaplayıcısıyla. İş Bankası'nın indirimi 26 Ekim'de vitrine yansımıştı. Hesapkurdu ortalaması 9 Ekim %3,61, 23 ve 30 Ekim %3,77, 6 ve 13 Kasım %3,76."
      />
      <p>
        Vitrinde indirim yapan üç banka var, yükselten yok; Vakıf Katılım,
        Kuveyt Türk, Ziraat Bankası, ING, Akbank ve listenin alt
        yarısındaki bankalar yerinde. Ortalamanın buna rağmen 0,15 puan
        artması çelişkili görünüyor. Hesapkurdu ortalamayı hangi bankalar ve
        hangi ağırlıklarla hesapladığını sayfada belirtmiyor; vitrinde
        görünmeyen teklifler ortalamaya girmiş olabilir, ama bunu
        doğrulayamıyoruz. Pratik sonuç aynı: &quot;ortalama&quot; bir
        teklifle aynı krediyi 48 ayda Ekim başına göre yaklaşık 15.500 TL
        daha pahalıya kullanıyorsunuz (506.581 TL yerine 522.080 TL).
      </p>

      <h2>TCMB büyüme sınırını gevşetti: bu faiz indirimi mi?</h2>
      <p>
        Hayır. Merkez Bankası bir süredir bankaların kredi portföylerinin
        ne kadar hızlı büyüyebileceğine sınır koyuyor: bir bankanın
        ilgili kredi türündeki bakiyesi sekiz haftalık dönemde belirli bir
        yüzdeden fazla artmamalı. 11 Kasım tarihli 2026-49 sayılı duyuruyla
        bu sınırlar şöyle değişti:
      </p>
      <PostTable
        head={["Kredi türü", "Önceki sınır", "Yeni sınır"]}
        rows={[
          ["İhtiyaç kredisi", "%3", "%3,5"],
          ["Taşıt kredisi", "%3", "%3,5"],
          ["KOBİ kredileri (TL)", "%5", "%5,5"],
          ["KOBİ dışı işletme kredileri (TL)", "%2", "%2,5"],
        ]}
        note="Sekiz haftalık büyüme sınırları. Kaynak: CNBC-e ve BS Finans'ın aktardığı TCMB duyurusu (11 Kasım 2026). Haberlere göre konut kredileri düzenlemenin dışında; kredi kartı için bir değişiklik haberlerde geçmiyor. Yeni sınırların hangi hesaplama döneminden itibaren uygulanacağı kaynaklarda belirtilmemiş."
      />
      <p>
        TCMB&apos;nin açıklanan gerekçesi makrofinansal istikrarı ve
        parasal aktarım mekanizmasını desteklemek. Sınırın yükselmesi
        bankalara aynı süre içinde daha fazla taşıt ve ihtiyaç kredisi
        verme alanı açıyor; ama faiz oranını belirlemiyor. Daha fazla kredi
        verebilmek isteyen bankaların fiyatta rekabet etmesi mümkün, fakat
        bu bir beklenti, veri değil: bu hafta vitrine yansıyan bir değişiklik
        görmedik. Etkisini önümüzdeki haftalarda{" "}
        <a href="/faiz-oranlari">faiz oranları sayfamızda</a>{" "}
        izleyeceğiz.
      </p>

      <h2>TCMB&apos;nin haftalık verisi neden bu kadar oynak?</h2>
      <p>
        Merkez Bankası&apos;nın haftalık ağırlıklı ortalamasına göre 6 Kasım
        haftasında yeni kullandırılan taşıt kredilerinde yıllık faiz{" "}
        <strong>%39,16</strong>{" "}oldu; bir önceki haftaya göre 552 baz puan
        düşüş. Baz puan değişiminden 30 Ekim haftası için %44,68 çıkıyor; 16
        Ekim haftasında oran %43,63, 9 Ekim haftasında %39,77&apos;ydi. 23
        Ekim haftasının verisini kaynaklarda bulamadık.
      </p>
      <p>
        Haftadan haftaya 4-5 puanlık oynamanın nedeni hacmin küçüklüğü:
        BDDK verisine göre 6 Kasım itibarıyla taşıt kredisi bakiyesi 42,7
        milyar TL, ihtiyaç kredisinin (2,66 trilyon TL) yaklaşık altmışta
        biri. Birkaç bankanın kampanyası ortalamayı belirgin biçimde
        oynatabiliyor. Bu yüzden taşıt kredisinde tek haftalık TCMB
        verisinden çok vitrindeki banka tekliflerine bakmak daha
        bilgilendirici.
      </p>

      <h2>Araç değeri kredi tutarını ve vadeyi sınırlıyor</h2>
      <p>
        Ekim yazımızda aktardığımız kademelere göre 400.000 TL&apos;ye
        kadar araçlarda değerin %70&apos;i, 48 aya kadar; 400.000-800.000 TL
        arasında %50&apos;si, 36 aya kadar kredilendirilebiliyor. Bu hafta
        kademelerde bir değişiklik haberi görmedik, ama tabloyu bu hafta
        yeniden doğrulamadık; başvurmadan önce bankanızdan teyit edin.
      </p>
      <PostTable
        head={["Örnek", "Kredi / vade", "En uygun (%3,14)", "Ortalama (%3,76)", "Fark"]}
        rows={[
          ["400.000 TL araç", "280.000 TL / 48 ay", "13.392 TL · 642.823 TL", "15.227 TL · 730.912 TL", "88.089 TL"],
          ["600.000 TL araç", "300.000 TL / 36 ay", "16.047 TL · 577.681 TL", "17.870 TL · 643.330 TL", "65.649 TL"],
        ]}
        note="Taksit · toplam geri ödeme, KKDF ve BSMV dahil, Kredio hesaplayıcısıyla. Tahsis ücreti ve kasko gibi masraflar hariç."
      />

      <h2>Vadeyi kısaltmak ne kazandırır?</h2>
      <PostTable
        head={["200.000 TL, %3,14", "Taksit", "Toplam ödeme", "Toplam maliyet"]}
        rows={[
          ["12 ay", "21.412 TL", "256.943 TL", "56.943 TL"],
          ["24 ay", "13.228 TL", "317.465 TL", "117.465 TL"],
          ["36 ay", "10.698 TL", "385.121 TL", "185.121 TL"],
          ["48 ay", "9.566 TL", "459.159 TL", "259.159 TL"],
        ]}
        note="Toplam maliyet = faiz + KKDF + BSMV. Kredio hesaplayıcısıyla hesaplandı."
      />
      <p>
        48 ay yerine 24 ay seçmek taksiti 3.662 TL artırıyor ama toplam
        maliyeti <strong>141.694 TL</strong>{" "}azaltıyor. Taşıt kredisinde
        faiz yükü kredinin kendisini 48 ayda aşıyor; bütçe izin veriyorsa
        vadeyi kısaltmak, oran avlamaktan daha büyük fark yaratıyor.
        Taksitin gelire oranını{" "}
        <a href="/blog/gelirin-yuzde-kaci-taksite-gitmeli">
          gelirin yüzde kaçı taksite gitmeli
        </a>{" "}
        yazımızdaki ölçütlerle kontrol edebilirsiniz.
      </p>

      <h2>Aralık&apos;ı beklemeli mi?</h2>
      <p>
        Merkez Bankası&apos;nın 10 Aralık toplantısında bir indirim daha
        gelip gelmeyeceği belirsiz; 12 Kasım&apos;daki Enflasyon Raporu ve
        kurum beklentilerini{" "}
        <a href="/blog/tcmb-enflasyon-raporu-kasim-2026-yil-sonu-tahmini">
          ayrı bir yazıda
        </a>{" "}
        topladık. Bir varsayım olarak taşıt ortalamasının 0,10 puan düşmesi
        200.000 TL / 48 ayda taksiti 216 TL, toplamı 10.351 TL azaltır. Bu,
        en uygun teklifle ortalama arasındaki 62.921 TL&apos;lik farkın
        altıda biri. Ekim indiriminden sonra taşıt ortalamasının düşmek
        yerine yükseldiğini de hatırlatalım.
      </p>

      <ToolCallout
        href="/tasit-kredisi-hesaplama?tutar=200000&faiz=3.14&vade=48"
        title="Taşıt kredinizi güncel oranla hesaplayın"
        description="Hesaplayıcıyı 200.000 TL, 48 ay ve %3,14 ile açın; KKDF ve BSMV dahil taksiti, toplam maliyeti ve amortisman tablosunu görün. Vadeyi 24 aya çekip farkı karşılaştırın."
      />
    </PostLayout>
  );
}
