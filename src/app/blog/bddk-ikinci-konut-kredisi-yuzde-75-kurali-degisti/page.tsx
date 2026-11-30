import type { Metadata } from "next";
import { PostLayout, PostTable, ToolCallout } from "@/components/BlogLayout";
import { getPost, postMetadata } from "@/lib/blog";

const SLUG = "bddk-ikinci-konut-kredisi-yuzde-75-kurali-degisti";
export const metadata: Metadata = postMetadata(SLUG);

const SOURCES = [
  {
    label:
      "BDDK Kurul Kararı 11604 (19.11.2026): konut kredilerinde kredi değer oranı ve azami kredi tutarı — BDDK, Resmî Gazete'de yayımlanmayan kurul kararları",
    url: "https://www.bddk.org.tr/Mevzuat/DokumanGetir/1352",
  },
  {
    label:
      "BDDK Kurul Kararı 10656 (24.08.2023): en az bir konutu olanlara %75 azaltım — BDDK",
    url: "https://www.bddk.org.tr/Mevzuat/DokumanGetir/1191",
  },
  {
    label:
      "BDDK Kurul Kararı 11364 (29.01.2026): konut değeri ve enerji sınıfına göre azami kredi tutarı tablosu — BDDK",
    url: "https://www.bddk.org.tr/Mevzuat/DokumanGetir/1327",
  },
  {
    label:
      "BDDK konut kredisi %75 azaltım şartını en az iki konuta çıkardı (20 Kasım 2026) — Endeks24",
    url: "https://www.endeks24.com/bddk-konut-kredisi-yuzde-75-azaltim-sartini-en-az-iki-konuta-cikardi",
  },
  {
    label: "Konut kredisinde yeni dönem: kısıtlama gevşetildi (20 Kasım 2026) — Takvim",
    url: "https://www.takvim.com.tr/ekonomi/2026/11/20/bddkdan-konut-kredisi-karari",
  },
  {
    label:
      "Konut kredisi faiz oranları, 1.000.000 TL / 120 ay karşılaştırması (23 Kasım 2026, ortalama 20 Kasım) — Hesapkurdu.com",
    url: "https://www.hesapkurdu.com/konut-kredisi",
  },
];

export default function Page() {
  return (
    <PostLayout post={getPost(SLUG)} sources={SOURCES}>
      <p>
        <strong>Güncelleme (30 Kasım 2026):</strong>{" "}Aşağıdaki taksit
        tablosu 23 Kasım oranlarıyla (en uygun %2,87, ortalama %3,52)
        hesaplandı. 30 Kasım itibarıyla en uygun teklif Akbank&apos;ta
        %2,85, Hesapkurdu ortalaması %3,45. Güncel banka tablosu ve 2-3
        milyon TL&apos;lik kredilerde yeni taksitler için{" "}
        <a href="/blog/konut-kredisi-faiz-oranlari-kasim-sonu-2026">
          Kasım sonu konut kredisi
        </a>{" "}
        yazımıza bakın.
      </p>
      <p>
        BDDK, 19 Kasım 2026 tarihli ve <strong>11604</strong>{" "}sayılı
        kararıyla ikinci ev alırken konut kredisinin önündeki en büyük engeli
        daralttı. Ağustos 2023&apos;ten beri kendisinin, eşinin veya 18 yaş
        altındaki çocuklarının üzerine kayıtlı <strong>en az bir</strong>{" "}
        konutu olan herkes için azami kredi tutarı{" "}
        <strong>%75 azaltılarak</strong>{" "}uygulanıyordu. Yeni kararla bu
        kesinti yalnızca <strong>en az iki</strong>{" "}konutu olanlara
        uygulanacak. Yani bugün tek evi olan biri, ikinci evini ilk kez ev
        alan biriyle aynı kredi/değer oranıyla finanse edebilecek. Karar 20
        Kasım&apos;da BDDK&apos;nın sitesinde yayımlandı; metinde ayrı bir
        yürürlük tarihi belirtilmemiş.
      </p>

      <h2>Karar metninde ne var?</h2>
      <PostTable
        head={["Konu", "10656 sayılı karar (2023)", "11604 sayılı karar (2026)"]}
        rows={[
          [
            "%75 azaltım kime?",
            "Kendisi, eşi veya 18 yaş altı çocuklarının en az bir konutu varsa",
            "Kendisi, eşi veya 18 yaş altı çocuklarının en az iki konutu varsa",
          ],
          [
            "Hisseli tapu",
            "Birden fazla konutta hisseli tapusu olanlar hariç, %50 ve altı hisseli konut sayılmaz",
            "İkiden fazla konutta hisseli tapusu olanlar hariç, %50 ve altı hisseli bir konut sayılmaz",
          ],
          [
            "Riskli yapı (6306 sayılı Kanun)",
            "Hüküm yok",
            "Riskli yapı tespiti nedeniyle yıkılmış veya yıkım kararı alınmış konutlardan yalnızca biri sayılmaz",
          ],
          [
            "Hangi kredilerde?",
            "Konut edinme kredileri ve taşıt kredisi hariç konut teminatlı krediler",
            "Aynı",
          ],
        ]}
        note="Kaynak: BDDK'nın sitesindeki 10656 ve 11604 sayılı karar metinleri. 2023 kararındaki köylerde ve köyden mahalleye dönüşen yerlerdeki konutların sayılmaması hükmüne yeni kararda değinilmiyor. Kararda katılım bankalarının konut finansmanına ayrıca değinilmiyor; yürürlük tarihi belirtilmemiş, uygulamaya ne zaman başlandığını bankanıza sorun."
      />
      <p>
        Hisseli tapu kuralı da bir kademe gevşedi: daha önce birden fazla
        konutta hissesi olan kişi istisnadan yararlanamıyordu, şimdi sınır
        &quot;ikiden fazla&quot;. Riskli yapı maddesi ise kentsel dönüşümde
        evi yıkılan ya da yıkılacak olan kişinin o evinin, yeni konut
        alırken sahiplik hesabına girmemesini sağlıyor; ama yalnızca bir
        konut için.
      </p>

      <h2>Tam oranlar ne? 11364 sayılı karardaki tablo</h2>
      <p>
        %75 kesinti, BDDK&apos;nın 29 Ocak 2026 tarihli 11364 sayılı
        kararındaki tabloya uygulanıyor. Kesintiye girmeyen biri için azami
        kredi, konutun değeri ve enerji kimlik belgesindeki sınıfa göre şöyle:
      </p>
      <PostTable
        head={["Konut değeri", "A-B sınıfı", "C sınıfı", "Diğer"]}
        rows={[
          ["5 milyon TL ve altı", "%90", "%80", "%70"],
          ["5-7 milyon TL", "%80", "%70", "%60"],
          ["7-10 milyon TL", "%70", "%60", "%50"],
          ["10-20 milyon TL", "%50", "%40", "%30"],
          ["20 milyon TL üstü", "%40", "%30", "%20"],
        ]}
        note="Azami kredi tutarının konut değerine oranı. Kaynak: BDDK 11364 sayılı karar metni. En az iki konutu olanlarda bu oranlar %75 azaltılarak uygulanıyor (örneğin %90 yerine %22,5)."
      />
      <p>
        Bu tabloyu ve enerji sınıfının etkisini{" "}
        <a href="/blog/konut-kredisinde-kredi-tutari-nasil-belirleniyor">
          konut kredisinde kredi tutarı nasıl belirleniyor
        </a>{" "}
        yazımızda anlatmıştık.
      </p>

      <h2>Tek evi olan için ne değişiyor: örnekler</h2>
      <PostTable
        head={["İkinci ev", "Eski azami kredi", "Yeni azami kredi", "Asgari peşinat (eski → yeni)"]}
        rows={[
          ["3 milyon TL, A-B sınıfı", "675.000 TL", "2.700.000 TL", "2.325.000 → 300.000 TL"],
          ["4 milyon TL, C sınıfı", "800.000 TL", "3.200.000 TL", "3.200.000 → 800.000 TL"],
          ["5 milyon TL, A-B sınıfı", "1.125.000 TL", "4.500.000 TL", "3.875.000 → 500.000 TL"],
          ["5 milyon TL, diğer", "875.000 TL", "3.500.000 TL", "4.125.000 → 1.500.000 TL"],
          ["6 milyon TL, A-B sınıfı", "1.200.000 TL", "4.800.000 TL", "4.800.000 → 1.200.000 TL"],
        ]}
        note="Azami kredi = konut değeri × 11364 sayılı karardaki oran; eski kuralda bu tutarın %25'i. Peşinat = konut değeri − azami kredi. Banka ekspertiz değeri satış fiyatından düşükse kredi tutarı da düşer; bankanın gelir ve kredi notu değerlendirmesi ayrıca uygulanır."
      />
      <p>
        Fark çok büyük: 5 milyon TL&apos;lik A sınıfı bir evde asgari
        peşinat 3.875.000 TL&apos;den <strong>500.000 TL</strong>&apos;ye
        iniyor. Tek evi olan ve ikinci evi için birikimi olmayan biri için
        bu, kredinin fiilen kapalı olduğu bir dönemden açık olduğu bir döneme
        geçiş demek.
      </p>

      <h2>Asıl sınır artık taksit</h2>
      <p>
        Mevzuatın izin verdiği kredi ile bankanın vereceği kredi aynı şey
        değil. Bu hafta 1.000.000 TL / 120 ay için en uygun oran Kuveyt
        Türk&apos;te <strong>%2,87</strong>, Hesapkurdu&apos;nun piyasa
        ortalaması %3,52. Bu oranlarla yeni sınırların taksiti:
      </p>
      <PostTable
        head={["Kredi / 120 ay", "%2,87 taksit", "%2,87 toplam", "%3,52 taksit", "%3,52 toplam"]}
        rows={[
          ["1.125.000 TL (eski sınır, 5 mn TL ev)", "33.407 TL", "4.008.893 TL", "—", "—"],
          ["2.700.000 TL", "80.178 TL", "9.621.342 TL", "96.560 TL", "11.587.218 TL"],
          ["3.200.000 TL", "95.026 TL", "11.403.073 TL", "114.442 TL", "13.732.999 TL"],
          ["4.500.000 TL", "133.630 TL", "16.035.571 TL", "160.934 TL", "19.312.030 TL"],
        ]}
        note="Kredio hesaplayıcısıyla, konut kredisinde KKDF ve BSMV yok varsayımıyla; yöntemi Hesapkurdu'nun %2,87 / 1 mn TL / 120 ay için gösterdiği 29.696 TL taksiti yeniden üreterek doğruladık. Oranlar 1 mn TL için listelenen tekliflerden; daha yüksek tutarlarda bankalar farklı oran uygulayabilir. Dosya masrafı, ekspertiz ve sigortalar hariç."
      />
      <p>
        4,5 milyon TL&apos;lik krediyi en uygun oranla bile 10 yılda ödemek
        aylık 133.630 TL taksit ve toplamda 16 milyon TL&apos;yi aşan geri
        ödeme demek. Bankalar taksitin gelire oranına baktığı için pek çok
        hane için gerçek sınır BDDK tablosu değil gelir olacak. Kendi
        gelirinizle ne kadar kredi çekebileceğinizi{" "}
        <a href="/kredi-cekebilir-miyim">kredi çekebilir miyim</a>{" "}
        hesaplayıcısıyla görebilirsiniz.
      </p>

      <h2>Kimler hâlâ kesintiye tabi?</h2>
      <ul>
        <li>
          Kendisi, eşi ve 18 yaş altı çocuklarının üzerine toplamda{" "}
          <strong>iki veya daha fazla</strong>{" "}konut kayıtlı olanlar. Bu
          kişiler üçüncü evi alırken %90 yerine %22,5 gibi oranlarla
          karşılaşmaya devam ediyor.
        </li>
        <li>
          İkiden fazla konutta hisseli tapusu olanlar: %50 ve altı hisse
          istisnasından yararlanamıyor.
        </li>
        <li>
          Karar metni konut sayısını kişi, eş ve 18 yaş altı çocuklar
          üzerinden birlikte sayıyor; eşinizin üzerindeki ev de hesaba
          giriyor.
        </li>
      </ul>

      <h2>Faize etkisi var mı?</h2>
      <p>
        Karar faiz oranlarıyla ilgili değil; yalnızca kredinin üst sınırını
        belirliyor. Konut kredisi vitrini bu hafta değişmedi: Kuveyt Türk
        %2,87, Ziraat Bankası ve Ziraat Katılım %2,89, Vakıf Katılım %2,94.
        Talebin artması orta vadede fiyatlara yansıyabilir, ama bu bir
        beklenti, veri değil. Haftalık tabloyu{" "}
        <a href="/faiz-oranlari">faiz oranları sayfamızda</a>, Kasım başındaki
        banka listesini{" "}
        <a href="/blog/konut-kredisi-faiz-oranlari-kasim-2026">
          Kasım konut kredisi
        </a>{" "}
        yazımızda bulabilirsiniz. 10 Aralık&apos;taki faiz kararına dair
        beklentileri{" "}
        <a href="/blog/tcmb-enflasyon-raporu-kasim-2026-yil-sonu-tahmini">
          Enflasyon Raporu yazımızda
        </a>{" "}
        topladık.
      </p>

      <ToolCallout
        href="/kredi-hesaplama?tur=konut&tutar=2700000&faiz=2.87&vade=120"
        title="İkinci ev kredinizi hesaplayın"
        description="Hesaplayıcıyı 2.700.000 TL, %2,87 ve 120 ay ile açtık (3 milyon TL'lik A sınıfı evin yeni azami kredisi). Tutarı ve vadeyi kendi planınıza göre değiştirip taksiti ve toplam maliyeti görün."
      />
    </PostLayout>
  );
}
