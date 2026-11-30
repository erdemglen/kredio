import type { Metadata } from "next";
import { PostLayout, PostTable, ToolCallout } from "@/components/BlogLayout";
import { getPost, postMetadata } from "@/lib/blog";

const SLUG = "aralik-2026-kira-artis-orani-ne-olacak";
export const metadata: Metadata = postMetadata(SLUG);

const SOURCES = [
  {
    label: "Tüketici Fiyat Endeksi, Ekim 2026 — TÜİK enflasyon bültenleri",
    url: "https://data.tuik.gov.tr/Kategori/GetKategori?p=Enflasyon-ve-Fiyat-106",
  },
  {
    label:
      "TÜFE endeks değerleri: 2003=100 (Aralık 2024 – Aralık 2025) ve 2025=100 (Ocak – Ekim 2026) — Oska Yazılım (TÜİK verisi)",
    url: "https://www.oska.com.tr/tufe-ve-yi-ufe-endeksleri/",
  },
  {
    label:
      "AA Finans'ın Kasım ayı Enflasyon Beklenti Anketi sonuçlandı: aylık %1,13, yıllık %30,10 (27 Kasım 2026) — Anadolu Ajansı",
    url: "https://www.aa.com.tr/tr/ekonomi/aa-finansin-kasim-ayi-enflasyon-beklenti-anketi-sonuclandi/4140463",
  },
  {
    label:
      "Enflasyon beklentisi Kasım 2026: açıklanma tarihi ve anket sonuçları — Uzmanpara / Milliyet",
    url: "https://uzmanpara.milliyet.com.tr/uzmanpara/enflasyon-beklentisi-kasim-2026-kasim-ayi-enflasyon-verisi-ne-zaman-ayin-kacinda-aciklanacak-enflasyon-beklenti-anketi-sonuclari-7710540",
  },
  {
    label:
      "Piyasanın yıl sonu enflasyon beklentisi %30'u aştı (TCMB Kasım Piyasa Katılımcıları Anketi, 13 Kasım 2026) — Euronews",
    url: "https://tr.euronews.com/2026/11/13/piyasanin-yil-sonu-enflasyon-beklentisi-yuzde-30u-asti",
  },
];

export default function Page() {
  return (
    <PostLayout post={getPost(SLUG)} sources={SOURCES}>
      <p>
        Aralık&apos;ta kira sözleşmesi yenilenecekler için tarih{" "}
        <strong>3 Aralık Perşembe, saat 10:00</strong>. TÜİK o sabah Kasım
        enflasyonunu açıklayacak ve Aralık&apos;ta yenilenen konut
        kiralarında uygulanabilecek yasal artış tavanı kesinleşecek. Resmî
        rakam henüz yok; her ay yaptığımız gibi TÜFE endeksinden kendimiz
        hesapladık: <strong>en olası değer %31,13</strong>, Kasım
        enflasyonu ne gelirse gelsin tavan %31,09 ile %31,24 arasında.
      </p>
      <p>
        Kasım için yöntemimiz %31,17 vermişti, açıklanan %31,23 oldu; aradaki
        0,06 puanın tamamı Ekim enflasyonunun beklentiyi aşmasından geliyordu
        (
        <a href="/blog/kasim-2026-kira-artis-orani-aciklandi">
          Kasım kira artış oranı açıklandı
        </a>
        ). Aynı hesap, gerçekleşen Ekim verisiyle %31,23&apos;ü birebir
        üretiyor.
      </p>

      <h2>Tavan nasıl hesaplanıyor</h2>
      <p>
        Türk Borçlar Kanunu&apos;nun 344. maddesine göre konut kirasındaki
        artış, TÜFE&apos;nin{" "}
        <strong>12 aylık ortalamalara göre değişim oranını</strong>{" "}aşamaz.
        Aralık yenilemeleri için bu oran, Aralık 2025–Kasım 2026 endeks
        ortalamasının Aralık 2024–Kasım 2025 ortalamasına bölünmesiyle
        bulunur. 24 aylık pencerenin 23 ayı belli; bilinmeyen tek şey Kasım
        2026&apos;nın aylık enflasyonu.
      </p>
      <p>
        TÜİK 2026&apos;dan itibaren TÜFE&apos;yi 2025=100 bazıyla
        yayımlıyor. İki seriyi 2025 yılı endeks ortalamasıyla birleştirdik;
        bu birleştirme Ocak 2026&apos;nın aylık %4,84&apos;lük değişimini,
        Ekim&apos;in %29,77&apos;lik yıllık enflasyonunu ve Kasım tavanını
        TÜİK&apos;in açıkladığı değerlerle aynı veriyor.
      </p>

      <h2>Kasım enflasyonu için beklentiler</h2>
      <PostTable
        head={["Kaynak", "Kasım aylık TÜFE beklentisi", "Not"]}
        rows={[
          [
            "TCMB Piyasa Katılımcıları Anketi (13 Kasım)",
            "%1,09",
            "Yıl sonu beklentisi %30,04",
          ],
          [
            "AA Finans anketi (27 Kasım, 20 ekonomist)",
            "%1,13",
            "Tahmin aralığı %0,80-1,80; yıllık %30,10",
          ],
          ["Bloomberg HT anketi (16 kurum)", "%1,10 (medyan)", "—"],
        ]}
        note="Kaynak: TCMB ve AA Finans anket sonuçlarını aktaran haberler. Bunlar tahmin; gerçekleşen veri 3 Aralık'ta açıklanacak."
      />

      <h2>Kasım enflasyonu ne gelirse tavan ne olur</h2>
      <PostTable
        head={[
          "Kasım 2026 aylık TÜFE",
          "Aralık kira artış tavanı (tahmin)",
          "Kasım yıllık enflasyon (tahmin)",
        ]}
        rows={[
          ["%0,80 (AA Finans en düşük tahmin)", "%31,09", "%29,69"],
          ["%1,00", "%31,12", "%29,94"],
          ["%1,09 (TCMB anketi)", "%31,13", "%30,06"],
          ["%1,30", "%31,15", "%30,33"],
          ["%1,50", "%31,18", "%30,59"],
          ["%2,00", "%31,24", "%31,23"],
        ]}
        note="Kaynak: TÜİK TÜFE endeksi üzerinden Kredio hesabı. AA Finans ortalaması %1,13 ile sonuç da %31,13'e yuvarlanıyor. Resmî veri 3 Aralık'ta açıklanacak."
      />
      <p>
        Ekonomistlerin en düşük ve en yüksek tahmini arasında bir puan fark
        var, ama tavan yalnızca 0,1 puan oynuyor. Kasım&apos;ın başında
        yaptığımız tahmin ~%31,14 idi (o zamanki anket beklentisi %1,18);
        beklenti biraz gerilediği için tahmini 0,01 puan aşağı çektik.
      </p>

      <h2>Yıllık enflasyon neden yeniden %30&apos;u aşabilir</h2>
      <p>
        Ortalamadan çıkacak ay Kasım 2025: o ay aylık enflasyon yalnızca{" "}
        <strong>%0,87</strong>{" "}idi. Kasım 2026 bunun üzerinde geldiği
        sürece yıllık enflasyon yükselir. Anket beklentisi %1,09 ile yıllık
        oran %29,77&apos;den <strong>%30,06</strong>&apos;ya çıkıyor; AA
        Finans ekonomistlerinin yıllık beklentisi de %30,10. Bu, yıllık
        enflasyonun kira tavanına iyice yaklaşması demek: makas
        Ekim&apos;de 1,46 puandı, anket beklentisiyle Kasım&apos;da yaklaşık{" "}
        <strong>1,1 puana</strong>{" "}iniyor.
      </p>
      <p>
        Bu tablo Merkez Bankası&apos;nın 10 Aralık kararını da ilgilendiriyor.
        Kasım anketinde katılımcıların Aralık için politika faizi beklentisi
        %35, yani 100 baz puan indirim. Yıllık enflasyonun yükselmesi bu
        beklentiyi zorlayabilir; ama bu bir yorum, veri değil. Kurumların
        beklentilerini{" "}
        <a href="/blog/tcmb-enflasyon-raporu-kasim-2026-yil-sonu-tahmini">
          Enflasyon Raporu yazımızda
        </a>{" "}
        topladık.
      </p>

      <h2>Örnek hesap</h2>
      <p>Tahmini %31,13 tavanla (kesin oran 3 Aralık&apos;ta belli olacak):</p>
      <PostTable
        head={[
          "Mevcut kira",
          "Artış tutarı (%31,13)",
          "Yeni kira (üst sınır)",
          "Kasım oranıyla (%31,23)",
        ]}
        rows={[
          ["20.000 TL", "6.226 TL", "26.226 TL", "26.246 TL"],
          ["25.000 TL", "7.782,50 TL", "32.782,50 TL", "32.807,50 TL"],
          ["30.000 TL", "9.339 TL", "39.339 TL", "39.369 TL"],
          ["40.000 TL", "12.452 TL", "52.452 TL", "52.492 TL"],
        ]}
        note="Kredio kira artış hesaplayıcısıyla hesaplandı. 25.000 TL'lik kirada Kasım tavanı ile Aralık tahmini arasındaki fark ayda 25 TL."
      />
      <p>
        Bu oran tarafların <strong>anlaşabileceği üst sınır</strong>. Daha
        düşük bir artışta anlaşmak serbest; sözleşmede daha yüksek bir oran
        yazılı olsa bile tavanı aşan kısım geçersiz. Yenileme tarihiniz Aralık
        içindeyse, 3 Aralık&apos;ta açıklanacak oran geçerli olacak.
      </p>

      <h2>Sırada Ocak var</h2>
      <PostTable
        head={["Yenileme ayı", "Esas alınan TÜFE verisi", "Tavan"]}
        rows={[
          ["Ekim 2026 (kesin)", "Eylül", "%31,49"],
          ["Kasım 2026 (kesin)", "Ekim (3 Kasım)", "%31,23"],
          ["Aralık 2026 (tahmin)", "Kasım (3 Aralık)", "~%31,13"],
          ["Ocak 2027 (kaba tahmin)", "Aralık (Ocak başı)", "~%31,04"],
        ]}
        note="Aralık satırı Kasım'ın %1,09, Ocak satırı ayrıca Aralık'ın %0,84 (TCMB Kasım anketi) gelmesi varsayımına dayanır. Bu varsayımlarla 2026 yıl sonu yıllık enflasyonu %30,00 çıkıyor. Aralık verisinin açıklanma tarihi kaynaklarda belirtilmemiş; TÜİK genellikle ayın 3'ünde açıklar."
      />
      <p>
        Kira tavanı Eylül&apos;den bu yana her ay 0,1-0,3 puan geriliyor ve
        bu yavaş gidiş Ocak&apos;ta da sürecek gibi görünüyor: 12 aylık
        ortalama, son iki yılın fiyat seyrini taşıdığı için manşet
        enflasyondaki aylık dalgalanmalara çok az tepki veriyor.
      </p>

      <h2>Ne yapmalı?</h2>
      <ol>
        <li>
          <strong>Aralık&apos;ta yenileme yapıyorsanız</strong>{" "}bütçe için
          %31,2 ile çalışmak güvenli; senaryo tablosu gerçekleşmenin bunun
          üstüne çıkması için Kasım enflasyonunun %2&apos;ye yaklaşması
          gerektiğini gösteriyor.
        </li>
        <li>
          <strong>Kira mı, ev mi</strong>{" "}diye düşünüyorsanız %31&apos;lik
          kira artışını konut kredisi faiziyle birlikte değerlendirin: bu
          hafta en uygun konut kredisi teklifi aylık %2,85 (Akbank). Banka
          banka güncel tabloyu{" "}
          <a href="/blog/konut-kredisi-faiz-oranlari-kasim-sonu-2026">
            Kasım sonu konut kredisi
          </a>{" "}
          yazımızda, haftalık özeti{" "}
          <a href="/faiz-oranlari">faiz oranları sayfamızda</a>{" "}
          bulabilirsiniz. Karşılaştırmayı{" "}
          <a href="/kira-mi-satin-almi">kira mı satın alma mı hesaplayıcısında</a>{" "}
          yapabilirsiniz.
        </li>
        <li>
          <strong>3 Aralık&apos;tan sonra</strong>{" "}kesin oranı ve Aralık
          tahminimizin ne kadar tuttuğunu yeni yazımızda paylaşacağız.
        </li>
      </ol>

      <ToolCallout
        href="/kira-artis-hesaplama?tufe=31.13"
        title="Kiranızı %31,13 ile hesaplayın"
        description="Hesaplayıcıyı Aralık için tahminimizle açtık; mevcut kiranızı girin, yeni kira tutarını görün. 3 Aralık'ta kesin oran açıklanınca oranı onunla değiştirin."
      />
    </PostLayout>
  );
}
