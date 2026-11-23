import type { Metadata } from "next";
import { PostLayout, PostTable, ToolCallout } from "@/components/BlogLayout";
import { getPost, postMetadata } from "@/lib/blog";

const SLUG = "kredi-karti-asgari-odeme-100-200-bin-tl-limit-yuzde-30";
export const metadata: Metadata = postMetadata(SLUG);

const SOURCES = [
  {
    label:
      "BDDK Kurul Kararı 11605 (19.11.2026): kredi kartı asgari ödeme tutarının değiştirilmesi — BDDK, Resmî Gazete'de yayımlanmayan kurul kararları",
    url: "https://www.bddk.org.tr/Mevzuat/DokumanGetir/1353",
  },
  {
    label:
      "BDDK'den kredi kartı kararı: asgari ödeme oranları değişti (20 Kasım 2026) — Cumhuriyet",
    url: "https://www.cumhuriyet.com.tr/ekonomi/bddk-den-kredi-karti-karari-asgari-odeme-oranlari-degisti-2557882",
  },
  {
    label:
      "Kredi kartı asgari ödeme oranı değişti: yeni oranlar yüzde kaç? (21 Kasım 2026) — Mihrap Haber",
    url: "https://www.mihraphaber.com/foto/29197458/kredi-karti-asgari-odeme-orani-degisti-yeni-oranlar-yuzde-kac",
  },
  {
    label:
      "Kredi Kartı İşlemlerinde Uygulanacak Azami Faiz Oranları (1 Kasım 2026: %3,25 / %3,75 / %4,25; yapılandırmada referans oran %3,11) — TCMB",
    url: "https://www.tcmb.gov.tr/wps/wcm/connect/TR/TCMB+TR/Main+Menu/Istatistikler/Bankacilik+Verileri/Kredi_Karti_Islemlerinde_Uygulanacak_Azami_Faiz_Oranlari",
  },
  {
    label:
      "İhtiyaç kredisi faiz oranları, 100.000 TL / 12 ay karşılaştırması (23 Kasım 2026, ortalama 20 Kasım) — Hesapkurdu.com",
    url: "https://www.hesapkurdu.com/ihtiyac-kredisi",
  },
];

export default function Page() {
  return (
    <PostLayout post={getPost(SLUG)} sources={SOURCES}>
      <p>
        BDDK, kredi kartı asgari ödeme kuralını iki ayda ikinci kez değiştirdi.
        19 Kasım 2026 tarihli ve <strong>11605</strong>{" "}sayılı kararla
        limiti 100.000 TL&apos;nin üzerinde olup 200.000 TL&apos;yi aşmayan
        kartlarda asgari ödeme dönem borcunun{" "}
        <strong>%40</strong>&apos;ından <strong>%30</strong>&apos;una indi.
        Karar 20 Kasım&apos;da BDDK&apos;nın sitesinde yayımlandı. Ekim
        başındaki ilk değişikliği{" "}
        <a href="/blog/bddk-kredi-karti-asgari-odeme-esigi-100-bin-tl">
          asgari ödeme eşiği 100 bin TL
        </a>{" "}
        yazımızda ele almıştık.
      </p>

      <h2>Yeni kademeler</h2>
      <PostTable
        head={["Kart limiti", "1 Ekim kararı", "19 Kasım kararı"]}
        rows={[
          ["100.000 TL ve altı", "%20", "%20 (değişmedi)"],
          ["100.000-200.000 TL", "%40", "%30"],
          ["200.000 TL üzeri", "%40", "%40 (değişmedi)"],
        ]}
        note="Asgari tutar = dönem borcu × orana; oranı belirleyen borç değil kart limiti. Kaynak: BDDK 11605 sayılı karar metni (Banka Kartları ve Kredi Kartları Hakkında Yönetmeliğin 22. maddesinin 7. fıkrası uyarınca). Önceki kademeler 1 Ekim 2026 tarihli karardan; BDDK'nın listesinde bu karar 11581 sayıyla yer alıyor."
      />
      <p>
        Karar metninde yürürlük tarihi ya da bankaların hangi hesap
        kesiminden itibaren uygulayacağı yazmıyor; mevcut kartların da
        kapsamda olup olmadığına ayrıca değinilmiyor. Haberlerde yeni oranın
        bankaların sistem güncellemesinin ardından hesap kesim tarihleriyle
        uygulanmasının beklendiği yazıyor, ama bu bir beklenti. Kendi
        kartınızda ne zaman başladığını ekstrenizden veya bankanızdan teyit
        edin.
      </p>

      <h2>Aylık yük azalıyor, borç uzuyor</h2>
      <p>
        Limiti 150.000 TL olan bir kart düşünelim. Her ay yalnızca asgari
        ödendiğini ve yeni harcama yapılmadığını varsayarak üç borç düzeyi
        için hesapladık:
      </p>
      <PostTable
        head={["Dönem borcu", "İlk asgari (%40 → %30)", "12. ay sonunda kalan", "Toplam faiz + vergi", "Kapanış süresi"]}
        rows={[
          ["60.000 TL", "24.000 → 18.000 TL", "333 → 1.863 TL", "8.327 → 11.642 TL", "28 → 41 ay"],
          ["120.000 TL", "48.000 → 36.000 TL", "667 → 3.726 TL", "16.655 → 23.283 TL", "29 → 43 ay"],
          ["150.000 TL", "60.000 → 45.000 TL", "834 → 4.657 TL", "20.818 → 29.104 TL", "30 → 44 ay"],
        ]}
        note="Aylık %3,75 akdi faiz (TCMB'nin 30.000-180.000 TL dönem borcu kademesi için 1 Kasım azami oranı) + %15 KKDF + %15 BSMV = vergiler dahil aylık %4,875. Asgari tutar her ay kalan borç üzerinden; yeni harcama, aidat ve gecikme yok. Kredio kredi kartı borç kapama hesaplayıcısıyla; yöntemi Ekim yazımızdaki 80.000 TL satırını (%40'ta 11.103 TL) yeniden üreterek doğruladık. Kapanış süresi kuruşlar dahil tam sıfırlanmaya kadar; borcun %99'u %40'ta 11, %30'da 16 ayda eriyor."
      />
      <p>
        150.000 TL borçta ilk ay ödemesi 15.000 TL azalıyor, ama yalnız
        asgari ödemeye devam edildiğinde bankaya giden faiz ve vergi{" "}
        <strong>8.286 TL</strong>{" "}artıyor (yaklaşık %40). Ekim&apos;deki
        %40&apos;tan %20&apos;ye inişe göre etkisi daha ılımlı, ama yön aynı:
        düşük asgari borcu yavaş eritir.
      </p>

      <h2>150.000 TL için seçenekler</h2>
      <PostTable
        head={["Yol", "Aylık ödeme", "Süre", "Faiz + vergi"]}
        rows={[
          ["Yalnız asgari, eski kural (%40)", "60.000 TL ile başlar, azalır", "30 ay", "20.818 TL"],
          ["Yalnız asgari, yeni kural (%30)", "45.000 TL ile başlar, azalır", "44 ay", "29.104 TL"],
          ["Her ay sabit 45.000 TL", "45.000 TL", "4 ay", "17.864 TL"],
          ["Her ay sabit 15.283 TL (kartta)", "15.283 TL", "14 ay", "59.099 TL"],
          ["İhtiyaç kredisi, %2,49, 12 ay", "15.283 TL", "12 ay", "33.400 TL"],
        ]}
        note="Kart satırları vergiler dahil aylık %4,875 ile. İhtiyaç kredisi satırı GSPara ve Fenerpara'nın 23 Kasım'da 100.000 TL / 12 ay için listelenen %2,49 oranıyla, KKDF ve BSMV dahil; 150.000 TL için aynı oranın geçerli olduğunu varsaydık, oran kredi notuna ve başvuru koşullarına bağlı. Piyasa ortalaması %3,47 ile taksit 16.460 TL, faiz ve vergi 47.523 TL."
      />
      <p>
        Yeni asgarinin ilk ay tutarını (45.000 TL) sabit ödeme olarak
        sürdürmek borcu 4 ayda kapatıyor ve yalnız asgariyle gitmeye göre{" "}
        <strong>11.240 TL</strong>{" "}tasarruf sağlıyor. Ayda 15.000 TL
        civarından fazlasını ödeyemeyen biri içinse kartta kalmak pahalı: aynı
        taksitle kartta 59.099 TL faiz ödenirken, en uygun ihtiyaç kredisinde
        12 ayda 33.400 TL. Bankalar kart borcunu yapılandırırken de TCMB&apos;ye
        göre aylık akdi faiz %3,11&apos;lik referans oranı aşamıyor; bu
        seçeneği de bankanıza sorabilirsiniz.
      </p>

      <h2>Ne yapmalı</h2>
      <ol>
        <li>
          <strong>Limitinize bakın.</strong>{" "}100.000-200.000 TL arasındaysa
          asgari tutarınız düşecek; borcunuz değil limitiniz belirleyici.
        </li>
        <li>
          <strong>Otomatik ödeme talimatını kontrol edin.</strong>{" "}Talimat
          &quot;asgari tutar&quot; ise ödemeniz fark etmeden %25 azalabilir.
          Sabit tutara çevirmek borcun daha hızlı erimesini sağlar.
        </li>
        <li>
          <strong>Limit düşürmenin etkisini hesaba katın.</strong>{" "}Limiti
          100.000 TL&apos;nin altına çekmek asgari oranı %20&apos;ye indirir;
          bu aylık yükü azaltır ama yukarıdaki tablodaki gibi borcu uzatır.
        </li>
        <li>
          <strong>Aralık oranlarını izleyin.</strong>{" "}TCMB kart azami
          faizlerini her ay açıklıyor; 1 Kasım oranları yıl başından beri
          aynı. Politika faizindeki olası bir indirimin kart faizine
          yansıyıp yansımayacağını{" "}
          <a href="/faiz-oranlari">faiz oranları sayfamızda</a>{" "}
          takip edeceğiz. Vergilerin hesabı için{" "}
          <a href="/blog/kkdf-ve-bsmv-nedir">KKDF ve BSMV nedir</a>{" "}
          yazımıza bakabilirsiniz.
        </li>
      </ol>

      <ToolCallout
        href="/kredi-karti-borc-kapama?borc=150000&faiz=4.875&mod=minPercent&asgari=30"
        title="Kart borcunuzu yeni asgariyle hesaplayın"
        description="Hesaplayıcıyı 150.000 TL borç, vergiler dahil aylık %4,875 faiz ve yeni %30 asgariyle açtık. Kendi borcunuzu girin, 'Sabit TL' moduna geçip aynı borcun kaç ayda biteceğini karşılaştırın."
      />
    </PostLayout>
  );
}
