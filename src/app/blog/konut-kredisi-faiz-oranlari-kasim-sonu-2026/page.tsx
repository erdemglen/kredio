import type { Metadata } from "next";
import { PostLayout, PostTable, ToolCallout } from "@/components/BlogLayout";
import { getPost, postMetadata } from "@/lib/blog";

const SLUG = "konut-kredisi-faiz-oranlari-kasim-sonu-2026";
export const metadata: Metadata = postMetadata(SLUG);

const SOURCES = [
  {
    label:
      "Konut kredisi faiz oranları, 1.000.000 TL / 120 ay karşılaştırması (30 Kasım 2026, ortalama 27 Kasım) — Hesapkurdu.com",
    url: "https://www.hesapkurdu.com/konut-kredisi",
  },
  {
    label:
      "Konut kredisi faizi %41,40'a çıktı, stok artışı yavaşladı (TCMB haftalık verisi, 20 Kasım haftası) — Emlak Manşet",
    url: "https://www.emlakmanset.com/konut-kredisi-faizi-yuzde-4140a-cikti-stok-artisi-yavasladi.html",
  },
  {
    label: "TL mevduat faizi %41,62'ye geriledi (20 Kasım haftası) — RHA Ajans",
    url: "https://rhaajans.com/haber/29234806/tl-mevduat-faizi-yuzde-4162ye-geriledi",
  },
  {
    label:
      "TCMB faiz beklentileri: 9 kurumdan Aralık'ta 100 baz puan indirim tahmini (Kasım 2026) — Paratic",
    url: "https://paratic.com/tcmb-faiz-beklentileri-9-kurumdan-aralikta-100-baz-puan-indirim-tahmini/",
  },
  {
    label: "2026 yılı PPK toplantı kararları ve takvimi — TCMB",
    url: "https://www.tcmb.gov.tr/wps/wcm/connect/TR/TCMB+TR/Main+Menu/Temel+Faaliyetler/Para+Politikasi/PPK/2026",
  },
];

export default function Page() {
  return (
    <PostLayout post={getPost(SLUG)} sources={SOURCES}>
      <p>
        Konut kredisi vitrini iki aydır neredeyse hiç kıpırdamıyordu. Kasım
        bitmeden bu değişti: <strong>Akbank</strong>{" "}oranını %3,15&apos;ten{" "}
        <strong>%2,85</strong>&apos;e indirerek Kuveyt Türk&apos;ü (%2,87)
        geride bıraktı ve listenin başına geçti. Garanti BBVA da Kasım
        başındaki %3,13&apos;ten %2,99&apos;a inmiş. Hesapkurdu&apos;nun
        ortalaması 20 Kasım&apos;daki %3,52&apos;den 27 Kasım&apos;da{" "}
        <strong>%3,45</strong>&apos;e geriledi. Bu yazı{" "}
        <a href="/blog/konut-kredisi-faiz-oranlari-kasim-2026">
          Kasım başı konut kredisi
        </a>{" "}
        yazımızın devamı: güncel tablo, iki bankanın indiriminin taksitteki
        karşılığı ve 10 Aralık toplantısı öncesinde beklemenin hesabı.
      </p>

      <h2>Banka banka Kasım sonu tablosu</h2>
      <p>
        1.000.000 TL, 120 ay vadeli konut kredisi için 30 Kasım 2026
        itibarıyla ilan edilen aylık oranlar:
      </p>
      <PostTable
        head={["Banka", "Aylık oran", "Taksit", "Toplam geri ödeme", "Kasım başı"]}
        rows={[
          ["Akbank", "%2,85", "29.513 TL", "3.541.528 TL", "%3,15"],
          ["Kuveyt Türk", "%2,87", "29.696 TL", "3.563.460 TL", "%2,87"],
          ["Ziraat Bankası", "%2,89", "29.879 TL", "3.585.425 TL", "%2,89"],
          ["Ziraat Katılım", "%2,89", "29.879 TL", "3.585.425 TL", "%2,89"],
          ["Vakıf Katılım", "%2,94", "30.337 TL", "3.640.476 TL", "%2,94"],
          ["Garanti BBVA", "%2,99", "30.798 TL", "3.695.719 TL", "%3,13"],
          ["QNB", "%2,99", "30.798 TL", "3.695.719 TL", "%2,99"],
          ["Halkbank", "%2,99", "30.798 TL", "3.695.719 TL", "%2,99"],
          ["TEB", "%3,09", "31.723 TL", "3.806.758 TL", "%3,09"],
          ["Emlak Katılım", "%3,39", "34.532 TL", "4.143.854 TL", "%3,39"],
          ["ING", "%3,54", "35.953 TL", "4.314.365 TL", "%3,54"],
          ["Şekerbank", "%3,58", "36.334 TL", "4.360.030 TL", "%3,58"],
          ["ICBC Turkey", "%3,83", "38.726 TL", "4.647.102 TL", "%3,83"],
        ]}
        note="Oranlar: Hesapkurdu.com, 30 Kasım 2026 (sayfada ilk listelenen 13 teklif); Kasım başı sütunu 2 Kasım listesi. Taksit ve toplam geri ödeme Kredio hesaplayıcısıyla annüite formülüyle hesaplandı (konut kredisi KKDF ve BSMV'den istisna); Hesapkurdu'nun gösterdiği toplam tutarlar masrafları içerdiği için bizimkinden biraz yüksek. Tahsis ücreti, ekspertiz, ipotek ve sigorta hariç. Kuveyt Türk, Ziraat Katılım, Vakıf Katılım ve Emlak Katılım oranları kâr payıdır. Garanti BBVA'nın oranını tam olarak ne zaman değiştirdiği belirtilmemiş; 23 Kasım'da Akbank hâlâ ilk üçte değildi."
      />

      <h2>İki indirimin taksitteki karşılığı</h2>
      <PostTable
        head={["Banka", "Eski taksit", "Yeni taksit", "Aylık fark", "10 yılda fark"]}
        rows={[
          ["Akbank (%3,15 → %2,85)", "32.281 TL", "29.513 TL", "2.768 TL", "332.189 TL"],
          ["Garanti BBVA (%3,13 → %2,99)", "32.095 TL", "30.798 TL", "1.297 TL", "155.651 TL"],
        ]}
        note="1.000.000 TL / 120 ay, Kredio hesaplayıcısıyla."
      />
      <p>
        Akbank&apos;ın 0,30 puanlık indirimi, ayda yaklaşık 2.800 TL ve 10
        yılda 332 bin TL daha az ödeme demek. Akbank ile Kuveyt Türk arasındaki
        fark ise yalnızca 0,02 puan: ayda 183 TL, 10 yılda 21.932 TL. Bu
        kadar küçük bir farkta tahsis ücreti, zorunlu sigortalar ve hesap
        şartları sıralamayı kolayca değiştirebilir; teklifleri toplam
        maliyet üzerinden karşılaştırın.
      </p>

      <h2>En uygun ile ortalama arasındaki fark</h2>
      <p>
        Listenin başı ile sonu arasındaki fark hâlâ çok büyük: %2,85 ile
        %3,83 arasında 1 milyon TL&apos;lik kredide aylık taksit farkı 9.213
        TL, 10 yıllık toplam farkı <strong>1.105.574 TL</strong>. Ortalama
        oranla (%3,45) karşılaştırınca da en uygun teklif ayda 5.586 TL,
        toplamda 670.387 TL daha ucuz. Ortalamanın bir haftada %3,52&apos;den
        %3,45&apos;e inmesinin karşılığı ise ayda 664 TL.
      </p>
      <PostTable
        head={["Kredi / 120 ay", "%2,85 taksit", "%2,85 toplam", "%3,45 taksit", "%3,45 toplam"]}
        rows={[
          ["1.000.000 TL", "29.513 TL", "3.541.528 TL", "35.099 TL", "4.211.915 TL"],
          ["2.000.000 TL", "59.025 TL", "7.083.055 TL", "70.199 TL", "8.423.830 TL"],
          ["3.000.000 TL", "88.538 TL", "10.624.583 TL", "105.298 TL", "12.635.745 TL"],
        ]}
        note="Kredio hesaplayıcısıyla. Oranlar 1 mn TL için listelenen tekliflerden; daha yüksek tutarlarda bankalar farklı oran uygulayabilir."
      />
      <p>
        BDDK&apos;nın 19 Kasım&apos;da tek konutu olanların ikinci ev
        kredisindeki %75 kesintiyi kaldırmasıyla daha yüksek tutarlar
        gündeme geldi (
        <a href="/blog/bddk-ikinci-konut-kredisi-yuzde-75-kurali-degisti">
          ikinci konut kredisi yazımız
        </a>
        ). 3 milyon TL&apos;lik bir kredide en uygun oranla ortalama oran
        arasındaki fark 10 yılda 2 milyon TL&apos;yi geçiyor.
      </p>

      <h2>Vade seçimi</h2>
      <PostTable
        head={["Vade (%2,85, 1 mn TL)", "Taksit", "Toplam faiz", "Toplam geri ödeme"]}
        rows={[
          ["60 ay", "34.980 TL", "1.098.786 TL", "2.098.786 TL"],
          ["120 ay", "29.513 TL", "2.541.528 TL", "3.541.528 TL"],
          ["180 ay", "28.682 TL", "4.162.818 TL", "5.162.818 TL"],
        ]}
        note="Kredio hesaplayıcısıyla. Bankalar vadeye göre farklı oran uygulayabilir; tablo aynı oranı varsayar."
      />
      <p>
        Bu faiz seviyesinde vadeyi 120 aydan 180 aya uzatmak taksiti yalnızca
        831 TL düşürüyor, ama toplam faizi 1,6 milyon TL artırıyor. Aylık oran
        yüksek olduğunda vadenin ilk yıllarındaki taksit neredeyse tamamen
        faize gidiyor; bunu{" "}
        <a href="/blog/vade-uzatmak-mantikli-mi">vade uzatmak mantıklı mı</a>{" "}
        yazımızda ayrıntılı anlattık.
      </p>

      <h2>10 Aralık&apos;ı beklemeli mi?</h2>
      <p>
        Merkez Bankası 10 Aralık&apos;ta yılın son faiz kararını açıklayacak.
        TCMB&apos;nin Kasım anketinde katılımcıların beklentisi 100 baz puan
        indirimle %35; Paratic&apos;in derlediği 12 kurumdan 9&apos;u da aynı
        görüşte, Goldman Sachs ve BBVA Research gibi bazı kurumlar sabit
        bekliyor. Ama konut kredisi vitrininin politika faizini birebir
        izlemediğini Ekim&apos;de gördük: 22 Ekim&apos;deki 100 baz puanlık
        indirimden sonraki ilk ay vitrin neredeyse yerinde saydı.
      </p>
      <PostTable
        head={["Aylık oran (1 mn TL / 120 ay)", "Taksit", "Toplam geri ödeme", "%2,85'e göre aylık fark"]}
        rows={[
          ["%2,85 (bugünkü en uygun)", "29.513 TL", "3.541.528 TL", "—"],
          ["%2,78", "28.875 TL", "3.465.025 TL", "638 TL"],
          ["%2,75", "28.603 TL", "3.432.365 TL", "910 TL"],
          ["%2,70", "28.151 TL", "3.378.108 TL", "1.362 TL"],
        ]}
        note="Senaryo tablosu; bir tahmin değil. 100 baz puanlık politika faizi indiriminin yıllık orana birebir yansıması aylık oranda yaklaşık 0,08 puana denk gelir. Kredio hesaplayıcısıyla."
      />
      <p>
        Bir indirim bütünüyle yansısa bile 1 milyon TL&apos;de aylık fark
        700 TL civarında kalıyor; bu hafta Akbank&apos;ın tek başına yaptığı
        indirim bunun dört katı. Yani bugün için kararı belirleyen şey
        Merkez Bankası&apos;nı beklemekten çok, en uygun teklifi bulmak.
        Faiz düşerse, erken kapama tavanı (120 ayda kalan anaparanın %2&apos;si)
        sonradan refinansmanı mümkün kılıyor; hesabını{" "}
        <a href="/blog/erken-kapama-cezasi-ne-kadar">erken kapama cezası</a>{" "}
        yazımızda bulabilirsiniz.
      </p>

      <h2>TCMB&apos;nin haftalık verisi ne diyor?</h2>
      <p>
        Vitrin oranları, bankaların ilan ettiği en düşük teklifler.
        Merkez Bankası&apos;nın haftalık verisi ise o hafta fiilen
        kullandırılan kredilerin ağırlıklı ortalamasını gösteriyor: 20
        Kasım haftasında konut kredisinde yıllık <strong>%41,40</strong>{" "}
        (bir önceki hafta %41,35). Basitçe 12&apos;ye bölünce aylık yaklaşık
        %3,45, yani Hesapkurdu ortalamasıyla aynı yerde. Aynı hafta TL
        mevduat faizi %41,62&apos;ye indi. Haftalık özeti{" "}
        <a href="/faiz-oranlari">faiz oranları sayfamızda</a>{" "}
        güncelliyoruz.
      </p>
      <p>
        Kira mı, ev mi sorusunu tartıyorsanız 3 Aralık&apos;ta belli olacak
        Aralık kira artış tavanı için hesabımız ~%31,13 (
        <a href="/blog/aralik-2026-kira-artis-orani-ne-olacak">
          Aralık kira artış oranı ne olacak?
        </a>
        ).
      </p>

      <ToolCallout
        href="/kredi-hesaplama?tur=konut&tutar=1000000&faiz=2.85&vade=120"
        title="Konut kredinizi hesaplayın"
        description="Hesaplayıcıyı 1.000.000 TL, %2,85 ve 120 ay ile açtık. Tutarı, oranı ve vadeyi değiştirip taksiti, toplam faizi ve amortisman tablosunu görün."
      />
    </PostLayout>
  );
}
