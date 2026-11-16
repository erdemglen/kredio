import type { Metadata } from "next";
import { PostLayout, PostTable, ToolCallout } from "@/components/BlogLayout";
import { getPost, postMetadata } from "@/lib/blog";

const SLUG = "tcmb-enflasyon-raporu-kasim-2026-yil-sonu-tahmini";
export const metadata: Metadata = postMetadata(SLUG);

const SOURCES = [
  {
    label: "TCMB enflasyon tahminlerini yukarı yönlü güncelledi (12 Kasım 2026) — Bloomberg HT",
    url: "https://www.bloomberght.com/yilin-son-enflasyon-raporu-3794290",
  },
  {
    label: "Merkez Bankası yıl sonu enflasyon tahminini açıkladı (12 Kasım 2026) — TRT Haber",
    url: "https://www.trthaber.com/haber/ekonomi/merkez-bankasi-yil-sonu-enflasyon-tahminini-acikladi-963028.html",
  },
  {
    label: "TCMB yıl sonu enflasyon tahminini %29,5'e yükseltti (Kasım 2026) — Türk Emlak Haber Ajansı",
    url: "https://www.emlakhaberajansi.com/tcmb-yil-sonu-enflasyon-tahminini-yuzde-295e-yukseltti.html",
  },
  {
    label:
      "TCMB Başkanı Karahan, Enflasyon Raporu Bilgilendirme Toplantısı'nda konuştu (12 Kasım 2026) — Hürses",
    url: "https://www.hurses.com.tr/tcmb-baskani-karahan-enflasyon-raporu-bilgilendirme-toplantisinda-konustu-1",
  },
  {
    label: "ING TCMB raporunu yorumladı: Aralık'ta faiz indirimi için alan var (12 Kasım 2026) — Paratic",
    url: "https://paratic.com/ing-tcmb-raporunu-yorumladi-aralikta-faiz-indirimi-icin-alan-var/",
  },
  {
    label:
      "Bankacılık devlerinden peş peşe Türkiye analizi: faiz, enflasyon ve kurda senaryolar (13 Kasım 2026) — Sözcü",
    url: "https://www.sozcu.com.tr/bankacilik-devlerinden-pes-pese-turkiye-analizi-faiz-enflasyon-ve-kurda-ayri-ayri-senaryolar-p380917",
  },
  {
    label:
      "Konut kredisi faizi %41,33'e geriledi, stok 855 milyar TL — TCMB haftalık verisi, 6 Kasım haftası (14 Kasım 2026) — Türk Emlak Haber Ajansı",
    url: "https://www.emlakhaberajansi.com/konut-kredisi-faizi-yuzde-4133e-geriledi-stok-855-milyar-tl.html",
  },
  {
    label:
      "Konut, ihtiyaç ve taşıt kredisi karşılaştırmaları (16 Kasım 2026, ortalamalar 13 Kasım) — Hesapkurdu.com",
    url: "https://www.hesapkurdu.com/konut-kredisi",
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
        Merkez Bankası Başkanı Fatih Karahan 12 Kasım&apos;da yılın son
        Enflasyon Raporu&apos;nu sundu ve tahminlerin neredeyse hepsi
        yukarı çekildi: 2026 yıl sonu enflasyon tahmini{" "}
        <strong>%28&apos;den %29,5&apos;e</strong>, 2027 ara hedefi{" "}
        <strong>%15&apos;ten %21&apos;e</strong>{" "}yükseldi. Karahan&apos;ın
        mesajı ise net: güncelleme &quot;gevşeme sinyali taşımıyor&quot;.
        Politika faizi %36&apos;da, bir sonraki karar 10 Aralık&apos;ta. Bu
        yazıda raporda ne değiştiğini, kurumların Aralık beklentilerini ve
        olası bir indirimin kredi taksitlerine ne kadar yansıyacağını
        topladık.
      </p>

      <h2>Raporda ne değişti?</h2>
      <PostTable
        head={["", "Önceki", "Yeni"]}
        rows={[
          ["2026 yıl sonu enflasyon tahmini", "%28", "%29,5"],
          ["2026 ara hedefi", "%24", "%24 (korundu)"],
          ["2027 ara hedefi", "%15", "%21"],
          ["2028 ara hedefi", "%9", "%13,5"],
          ["2029 ara hedefi", "—", "%9"],
          ["2026 ortalama petrol varsayımı", "87,8 $", "97,2 $"],
          ["2027 ortalama petrol varsayımı", "76,4 $", "86,7 $"],
          ["2026 gıda enflasyonu varsayımı", "%28,5", "%31,3"],
        ]}
        note="Kaynak: Bloomberg HT, TRT Haber ve Türk Emlak Haber Ajansı'nın aktardığı Enflasyon Raporu 2026-IV sunumu (12 Kasım 2026). Tahmin aralıkları (alt ve üst sınır) incelediğimiz haberlerde belirtilmemiş. Orta vadeli hedef %5."
      />
      <p>
        Gerekçe olarak savaş kaynaklı enerji fiyatları öne çıkıyor: Merkez
        Bankası enerji fiyatlarının önceki rapordakinden daha uzun süre
        yüksek kalacağını varsayıyor; doğal gazın petrolden fazla arttığı,
        ithalat fiyatları ve taşımacılık maliyetlerinin yükseldiği
        belirtiliyor. Gıda varsayımı da yukarı çekildi. Öte yandan sunumda
        ana eğilimdeki iyileşmenin sürdüğü, ancak arz şoklarının bunun
        manşet enflasyona yansımasını sınırladığı vurgulandı.
      </p>
      <p>
        Bağlam için: TÜİK&apos;e göre yıllık enflasyon Ekim&apos;de
        %29,77&apos;ydi (ayrıntı{" "}
        <a href="/blog/kasim-2026-kira-artis-orani-aciklandi">
          Kasım kira artış oranı yazımızda
        </a>
        ). Yeni %29,5 tahmini, Merkez Bankası&apos;nın yıl sonuna kadar
        yıllık oranın Ekim seviyesinin yalnızca biraz altına inmesini
        beklediği anlamına geliyor. 2026 ara hedefi %24 korunsa da tahmin
        bunun 5,5 puan üzerinde.
      </p>

      <h2>Aralık&apos;ta indirim gelir mi?</h2>
      <p>
        Karahan sıkı para politikası duruşunun süreceğini söyledi; sunumu
        aktaran haberlerde Aralık toplantısına dair doğrudan bir ifade yer
        almıyor. Rapor sonrası kurum yorumları ikiye ayrılıyor:
      </p>
      <PostTable
        head={["Kurum", "10 Aralık beklentisi", "Not"]}
        rows={[
          ["ING", "100 bp indirim (%35)", "Temel enflasyondaki düşüşe vurgu indirimi destekliyor; 2027 sonu politika faizi %30"],
          ["Deutsche Bank", "100 bp indirim (%35)", "2027 sonu politika faizi %30, enflasyon %25"],
          ["Goldman Sachs", "Sabit (%36)", "Çekirdek enflasyon vurgusunun indirim ihtimalini artırdığını, ama temel senaryosunun sabit olduğunu belirtiyor"],
        ]}
        note="Kaynak: Paratic (12 Kasım) ve Sözcü (13 Kasım 2026) haberleri. Bunlar kurum tahminleridir, Merkez Bankası'nın açıklaması değildir."
      />
      <p>
        Rapor öncesinde Matriks&apos;in derlediği dokuz kurumdan beşi
        Aralık&apos;ta 100 baz puan indirim, üçü sabit bekliyordu (ayrıntı{" "}
        <a href="/blog/tcmb-ppk-ozeti-aralik-faiz-indirimi-ekim-enflasyonu">
          TCMB toplantı özeti yazımızda
        </a>
        ). Rapor bu tabloyu belirgin biçimde değiştirmiş görünmüyor. 10
        Aralık&apos;tan önce izlenecek veri, Kasım enflasyonu: TÜİK&apos;in
        olağan takvimine göre 3 Aralık&apos;ta açıklanacak ve aynı gün
        Aralık&apos;ta yenilenen kiraların yasal tavanı da belli olacak.
      </p>

      <h2>Kredi faizlerinde son durum</h2>
      <p>
        Ekim indiriminden bu yana vitrin liderleri pek kıpırdamadı. 16
        Kasım itibarıyla Hesapkurdu&apos;da en uygun oranlar ve piyasa
        ortalamaları (13 Kasım):
      </p>
      <PostTable
        head={["Kredi", "En uygun", "Piyasa ortalaması", "9 Ekim ortalaması"]}
        rows={[
          ["Konut (1.000.000 TL / 120 ay)", "%2,87 Kuveyt Türk", "%3,52", "%3,61"],
          ["İhtiyaç (100.000 TL / 12 ay)", "%2,49 GSPara, Fenerpara", "%3,39", "%3,61"],
          ["Taşıt (200.000 TL / 48 ay)", "%3,14 Vakıf Katılım", "%3,76", "%3,61"],
        ]}
        note="Aylık oranlar. Kaynak: Hesapkurdu.com. 9 Ekim, 22 Ekim indiriminden önceki son ortalama."
      />
      <p>
        İndirimden önceye göre konut ortalaması 0,09, ihtiyaç ortalaması
        0,22 puan geriledi; taşıt ortalaması ise 0,15 puan yükseldi (
        <a href="/blog/tasit-kredisi-faiz-oranlari-kasim-2026">
          Kasım taşıt kredisi
        </a>{" "}
        yazımızda ayrıntılı). İhtiyaç ortalaması ise bu hafta
        %3,37&apos;den %3,39&apos;a çıktı. Merkez Bankası&apos;nın haftalık
        ağırlıklı ortalamasında 6 Kasım haftası konut kredisi{" "}
        <strong>%41,33</strong>{" "}(−16 baz puan), ihtiyaç %59,20 (+52 baz
        puan), taşıt %39,16 (−552 baz puan), TL mevduat %42,04 (−2 baz
        puan). 16 Ekim haftasıyla (indirim öncesi) karşılaştırınca ihtiyaçta
        2,3 puan, konutta 0,17 puan düşüş var.
      </p>
      <p>
        Merkez Bankası 11 Kasım&apos;da ihtiyaç ve taşıt kredilerinde sekiz
        haftalık büyüme sınırını da %3&apos;ten %3,5&apos;e çıkardı. Bu bir
        faiz kararı değil, bankalara daha fazla kredi verme alanı tanıyan
        bir makroihtiyati adım; vitrine etkisi henüz görünmüyor.
      </p>

      <h2>İndirim gelirse taksit ne kadar değişir?</h2>
      <p>
        Ekim&apos;deki 100 baz puanlık indirimden sonra ihtiyaç ortalaması
        yaklaşık 0,2 puan, konut ortalaması 0,1 puan geriledi. Aşağıdaki
        tablo bir tahmin değil, aylık oranda 0,10 puanlık bir düşüşün
        duyarlılık hesabı:
      </p>
      <PostTable
        head={["Kredi", "Bugünkü oran", "Taksit", "0,10 puan düşükte", "Toplamda fark"]}
        rows={[
          ["Konut, 1.000.000 TL / 120 ay", "%2,87", "29.696 TL", "28.784 TL", "−109.330 TL"],
          ["Konut, ortalama", "%3,52", "35.763 TL", "34.816 TL", "−113.702 TL"],
          ["İhtiyaç, 100.000 TL / 12 ay", "%3,39", "10.908 TL", "10.827 TL", "−974 TL"],
          ["İhtiyaç, 100.000 TL / 36 ay", "%3,39", "5.591 TL", "5.493 TL", "−3.500 TL"],
          ["Taşıt, 200.000 TL / 48 ay", "%3,76", "10.877 TL", "10.661 TL", "−10.351 TL"],
        ]}
        note="Konut KKDF ve BSMV'den muaf; ihtiyaç ve taşıt KKDF %15 ve BSMV %15 dahil. Kredio hesaplayıcısıyla hesaplandı; %2,87 / 1 milyon TL / 120 ay taksiti Hesapkurdu'nun listelediği 29.696 TL ile birebir aynı."
      />
      <p>
        Uzun vadeli konut kredisinde küçük bir oran farkı toplamda yüz bin
        TL&apos;yi aşıyor; kısa vadeli ihtiyaç kredisinde ise bin TL
        civarında kalıyor. Konut kredisinde bugün çekip oran düşerse
        yeniden yapılandırma seçeneğini, erken kapama tazminatıyla birlikte{" "}
        <a href="/blog/konut-kredisi-faiz-oranlari-kasim-2026">
          Kasım konut kredisi
        </a>{" "}
        yazımızda hesapladık.
      </p>

      <h2>Ne yapmalı?</h2>
      <ol>
        <li>
          <strong>Aralık indirimini kesin saymayın.</strong>{" "}Kurumlar
          bölünmüş durumda, Merkez Bankası gevşeme sinyali vermediğini
          söylüyor. Planınızı bugünkü oranlarla yapın.
        </li>
        <li>
          <strong>Kısa vadede beklemenin getirisi düşük.</strong>{" "}12 aylık
          100.000 TL ihtiyaç kredisinde 0,10 puanlık düşüşün değeri 974 TL;
          en uygun teklif ile ortalama arasındaki fark bunun birkaç katı.
        </li>
        <li>
          <strong>Konutta oran farkı büyük, karşılaştırma şart.</strong>{" "}En
          uygun (%2,87) ile ortalama (%3,52) arasında 120 ayda 728.102 TL
          fark var.
        </li>
        <li>
          <strong>Haftalık değişimi takip edin.</strong>{" "}Güncel en uygun ve
          ortalama oranlar{" "}
          <a href="/faiz-oranlari">faiz oranları sayfamızda</a>; politika
          faizinin kredi faizine nasıl geçtiğini{" "}
          <a href="/blog/tcmb-repo-faizi-nedir-kredi-faizine-etkisi">
            TCMB repo faizi nedir
          </a>{" "}
          yazısında anlattık.
        </li>
      </ol>

      <ToolCallout
        href="/kredi-hesaplama?tur=konut&tutar=1000000&faiz=2.87&vade=120"
        title="Kredinizi güncel oranla hesaplayın"
        description="Hesaplayıcıyı 1.000.000 TL, 120 ay ve %2,87 ile açtık. Oranı 0,10 puan düşürerek olası bir indirimin taksitinize etkisini kendiniz görün; türü ihtiyaç veya taşıt yaparak KKDF ve BSMV dahil hesaplayın."
      />
    </PostLayout>
  );
}
