// Otomatik üretildi — FTR Lisans PWA Service Worker (istek-üzerine görsel/not önbelleği)
const CACHE_PREFIX = "ftr-lisans-pwa-";
const CACHE_NAME = CACHE_PREFIX + "7573d112eb28";
const CORE_ASSETS = ["./","./apple-touch-icon.png","./assets/content-DCGQGrYj.js","./assets/index-Bbmds_dX.css","./assets/index-urwasjm5.js","./assets/plus-jakarta-sans-latin-ext-wght-italic-DJWiFoht.woff2","./assets/plus-jakarta-sans-latin-ext-wght-normal-DmpS2jIq.woff2","./assets/plus-jakarta-sans-latin-wght-italic-DnD1KgkH.woff2","./assets/plus-jakarta-sans-latin-wght-normal-eXO_dkmS.woff2","./assets/vendor-hIViRDeH.js","./icon-192.png","./icon-512.png","./icon.svg","./index.html","./manifest.webmanifest"];
const ATLAS_ASSETS = ["./atlas/01b/01b-renkli-lomber-ust.png","./atlas/01b/01b-renkli-lomber-yan.png","./atlas/01b/01b-renkli-multifidus-gray.png","./atlas/01b/01b-renkli-torakal-ust.png","./atlas/01b/01b-renkli-torakal-yan.png","./atlas/01b/gray389-derin-sirt-clean.jpg","./atlas/01b/gray389-derin-sirt.jpg","./atlas/01b/gray409-govde-clean.jpg","./atlas/01b/gray409-govde.jpg","./atlas/01b/gray82-torakal-clean.jpg","./atlas/01b/gray82-torakal.jpg","./atlas/01b/gray93-lomber-clean.jpg","./atlas/01b/gray93-lomber.jpg","./atlas/01b/openstax-diyafram.jpg","./atlas/01b/openstax-karin.jpg","./atlas/01b/openstax-vertebral.jpg","./atlas/01c/01c-gray202-skapula-clean.jpg","./atlas/01c/01c-gray202-skapula.jpg","./atlas/01c/01c-gray326-baglar-clean.jpg","./atlas/01c/01c-gray326-baglar.jpg","./atlas/01c/01c-gray410-pektoral.jpg","./atlas/01c/01c-gray412-kaf.jpg","./atlas/01c/01c-openstax-omuz-clean.jpg","./atlas/01c/01c-openstax-omuz.jpg","./atlas/01c/01c-renkli-deltoid.png","./atlas/01c/01c-renkli-kaf-arka-openstax.png","./atlas/01c/01c-renkli-kaf.png","./atlas/01c/01c-renkli-omuz-sema.png","./atlas/01c/01c-renkli-pektoral.png","./atlas/01c/01c-renkli-skapula-arka.jpg","./atlas/01c/01c-renkli-skapula.jpg","./atlas/01c/01c-renkli-subskapularis.png","./atlas/01d/01d-gray212-ulna-clean.jpg","./atlas/01d/01d-gray212-ulna.jpg","./atlas/01d/01d-gray329-medial.jpg","./atlas/01d/01d-gray330-lateral.jpg","./atlas/01d/01d-gray414-fleksor.jpg","./atlas/01d/01d-gray418-ekstansor-clean.jpg","./atlas/01d/01d-gray418-ekstansor.jpg","./atlas/01e/01e-gray219-palmar-kemik.jpg","./atlas/01e/01e-gray220-dorsal-kemik.jpg","./atlas/01e/01e-gray221-skafoid.jpg","./atlas/01e/01e-gray334-volar-bag.jpg","./atlas/01e/01e-gray335-dorsal-bag.jpg","./atlas/01e/01e-gray336-koronal-eklem.jpg","./atlas/01e/01e-gray422-bilek-kesit.jpg","./atlas/01e/01e-gray423-sinovyal-kilif.jpg","./atlas/01e/01e-gray426-tenar-hipotenar.jpg","./atlas/01e/01e-gray427-lumbrikal.jpg","./atlas/01f/01f-gray523-aksiller-arter.jpg","./atlas/01f/01f-gray528-onkol-arter.jpg","./atlas/01f/01f-gray808-pleksus.jpg","./atlas/01f/01f-gray809-aksilla.jpg","./atlas/01f/01f-gray810-skapular.jpg","./atlas/01f/01f-gray811-kutanöz-on.jpg","./atlas/01f/01f-gray812-alan-on.jpg","./atlas/01f/01f-gray813-kutanöz-arka.jpg","./atlas/01f/01f-gray814-alan-arka.jpg","./atlas/01f/01f-gray815-palmar.jpg","./atlas/02a/02a-ap.png","./atlas/02a/02a-ligand.png","./atlas/02a/02a-mekanik.png","./atlas/02a/02a-osmoz.png","./atlas/02a/02a-pompa.png","./atlas/02a/02a-saltatuvar.jpg","./atlas/02a/02a-sizinti.png","./atlas/02a/02a-transport.png","./atlas/02a/02a-voltaj.png","./atlas/02a/02a-zar.png","./atlas/02b/02b-atp.png","./atlas/02b/02b-blausen.png","./atlas/02b/02b-gevseme.png","./atlas/02b/02b-katman.png","./atlas/02b/02b-kayma.png","./atlas/02b/02b-kopru.png","./atlas/02b/02b-lif.png","./atlas/02b/02b-motorplak.png","./atlas/02b/02b-nmj.png","./atlas/02b/02b-sarkomer.png","./atlas/02b/02b-triad.png","./atlas/02b/02b-uyarilma.png","./atlas/02c/02c-atp.png","./atlas/02c/02c-kasilma.png","./atlas/02c/02c-katman.png","./atlas/02c/02c-kayma.png","./atlas/02c/02c-lif.png","./atlas/02c/02c-sarkomer.png","./atlas/02c/02c-segirme.png","./atlas/02c/02c-sumasyon.png","./atlas/02c/02c-treppe.png","./atlas/02c/02c-uzunluk.png","./atlas/02d/02d-alveol.png","./atlas/02d/02d-basinc.png","./atlas/02d/02d-debi.png","./atlas/02d/02d-difuzyon.png","./atlas/02d/02d-ekg.png","./atlas/02d/02d-kalp-otonom.png","./atlas/02d/02d-parasempatik.png","./atlas/02d/02d-plevra.png","./atlas/02d/02d-pv.png","./atlas/02d/02d-sempatik.png","./atlas/02d/02d-siklus.png","./atlas/02d/02d-soluk.png","./atlas/02e/02e-adh.png","./atlas/02e/02e-buyume.png","./atlas/02e/02e-geribildirim.png","./atlas/02e/02e-glukoz.png","./atlas/02e/02e-hipofiz-hormon.png","./atlas/02e/02e-hipofiz.png","./atlas/02e/02e-kompartman.png","./atlas/02e/02e-postabsorptif.png","./atlas/02e/02e-pth.png","./atlas/02e/02e-raas.png","./atlas/02e/02e-termo.png","./atlas/02e/02e-tiroid.png","./atlas/04a/04a-femur-acilari.png","./atlas/04a/04a-femur-proksimal.png","./atlas/04a/04a-gluteal-uyluk.png","./atlas/04a/04a-gluteus-medius.png","./atlas/04a/04a-kalca-bag-arka.png","./atlas/04a/04a-kalca-eklemi.png","./atlas/04a/04a-koksa-kemigi.png","./atlas/04a/04a-labrum-asetabulum.png","./atlas/04a/04a-pelvik-baglar.png","./atlas/04a/04a-pelvis-cinsiyet.png","./atlas/04a/04a-pelvis-genel.png","./atlas/04a/04a-piriformis-derin.png","./atlas/04b/04b-adduktor.png","./atlas/04b/04b-diz-arka-kas.png","./atlas/04b/04b-diz-kesit.png","./atlas/04b/04b-diz-on.png","./atlas/04b/04b-hamstring.png","./atlas/04b/04b-meniskus.png","./atlas/04b/04b-uyluk-on.png","./atlas/04b/04b-valgus.png","./atlas/04c/04c-ayak-bilegi-bag.png","./atlas/04c/04c-ayak-kaslari.png","./atlas/04c/04c-ayak-kemikleri.png","./atlas/04c/04c-bacak-kaslari.png","./atlas/04c/04c-bacak-kesit.png","./atlas/04c/04c-bacak-kompartman-3d.png","./atlas/04c/04c-fibularis-lateral.png","./atlas/04c/04c-lateral-bag.png","./atlas/04c/04c-plantar-fasya.png","./atlas/04c/04c-tibia-fibula.png","./atlas/04c/04c-tibialis-anterior.png","./atlas/04c/04c-tibialis-posterior.png","./atlas/04d/04d-arka-alt-sinirler.png","./atlas/04d/04d-ayak-taban-duyu.png","./atlas/04d/04d-bacak-peroneal.png","./atlas/04d/04d-dermatom-arka.png","./atlas/04d/04d-dermatom-on.png","./atlas/04d/04d-femoral-obturator.png","./atlas/04d/04d-lomber-pleksus.png","./atlas/04d/04d-periferik-sinir-katman.png","./atlas/04d/04d-sakral-pleksus.png","./atlas/04d/04d-siyatik-piriformis.png","./atlas/04d/04d-tarsal-tunel.png","./atlas/04d/04d-vucut-ana-sinirler.png","./atlas/04e/04e-boyun-on-hyoid-kaslari.png","./atlas/04e/04e-boyun-scm-skalen-ucgenler.png","./atlas/04e/04e-cigneme-kaslari.png","./atlas/04e/04e-farinks-larinks-anatomisi.png","./atlas/04e/04e-fasiyal-sinir-dallari.png","./atlas/04e/04e-hyoid-kemigi.png","./atlas/04e/04e-kranyum-lateral.png","./atlas/04e/04e-mandibula-anatomisi.png","./atlas/04e/04e-tme-eklem-diski.png","./atlas/04e/04e-trigeminal-sinir.png","./atlas/04e/04e-yutma-fazlari.png","./atlas/04e/04e-yuz-mimik-kaslari.png","./atlas/04f/04f-abdominal-bolgeler.png","./atlas/04f/04f-akciger-loblar-bronslar.png","./atlas/04f/04f-diyafram-acikliklari.png","./atlas/04f/04f-kalp-ic-kapaklar.png","./atlas/04f/04f-kalp-ileti-sistemi.png","./atlas/04f/04f-kalp-yuzey-koroner.png","./atlas/04f/04f-mediyasten-transvers.png","./atlas/04f/04f-plevra-boslugu.png","./atlas/04f/04f-plevra-sinirlari-reses.png","./atlas/04f/04f-respiratuvar-zon-asinus.png","./atlas/04f/04f-toraks-duvari-kaslari.png","./atlas/04f/04f-toraks-kafesi.png","./atlas/04f/04f-ust-mediyasten-damar-sinir.png","./atlas/05a/05a-brodmann-alanlari.png","./atlas/05a/05a-dural-venoz-sinusler.png","./atlas/05a/05a-korteks-loblar.png","./atlas/05a/05a-kortikal-duyu-dil.png","./atlas/05a/05a-kortikal-sulama-lateral.png","./atlas/05a/05a-kortikal-sulama-medial.png","./atlas/05a/05a-kortikospinal-motor-yol.png","./atlas/05a/05a-meninksler-sinusler.png","./atlas/05a/05a-motor-duyu-homunkulus.png","./atlas/05a/05a-ventrikul-3d-blausen.png","./atlas/05a/05a-ventrikuller-bos-dolasimi.png","./atlas/05a/05a-willis-poligonu.png","./atlas/05b/05b-brown-sequard-bulgular.png","./atlas/05b/05b-cikan-yollar-dcml-sts.png","./atlas/05b/05b-dcml-yolu-gray.png","./atlas/05b/05b-gray-fasikuller.png","./atlas/05b/05b-inkomplet-kord-sendromlari.png","./atlas/05b/05b-konus-kauda-ekuina.png","./atlas/05b/05b-omurilik-histoloji.png","./atlas/05b/05b-segmental-kesitler-gray.png","./atlas/05b/05b-spinal-damarlar-gray.png","./atlas/05b/05b-spinal-sinir-kokleri.png","./atlas/05b/05b-traktuslar-enine-kesit.png","./atlas/05c/05c-beyin-sapi-konum.png","./atlas/05c/05c-beyin-sapi-lateral.png","./atlas/05c/05c-cekirdekler-dorsal.png","./atlas/05c/05c-duyu-cekirdekleri.png","./atlas/05c/05c-ekstraokuler-kaslar.png","./atlas/05c/05c-kranyal-sinirler-taban.png","./atlas/05c/05c-krista-ampulla.png","./atlas/05c/05c-lemniskus.png","./atlas/05c/05c-makula-otolit.png","./atlas/05c/05c-medulla-cekirdekler.png","./atlas/05c/05c-motor-cekirdekler.png","./atlas/05c/05c-piramidal-yol.png","./atlas/05c/05c-scm-trapezius.png","./atlas/05c/05c-tat-papilla.png","./atlas/05c/05c-vor-mlf.png","./atlas/05d/05d-bazal-baglanti.png","./atlas/05d/05d-bazal-devre.png","./atlas/05d/05d-bazal-kesit.png","./atlas/05d/05d-bazal-koronal-gray.png","./atlas/05d/05d-bazal-normal.png","./atlas/05d/05d-bazal-parkinson.png","./atlas/05d/05d-kaudat-lentiform.png","./atlas/05d/05d-serebellar-pedinkul.png","./atlas/05d/05d-serebellum-bolge.png","./atlas/05d/05d-serebellum-dentat.png","./atlas/05d/05d-serebellum-korteks.png","./atlas/05d/05d-serebellum-sagittal.png","./atlas/05e/05e-agri-asenden-yollar.png","./atlas/05e/05e-capraz-ekstansor.png","./atlas/05e/05e-dorsal-boynuz-ltp.png","./atlas/05e/05e-gto.png","./atlas/05e/05e-hiperaljezi-sinaptik.png","./atlas/05e/05e-kapi-kontrol-abeta.png","./atlas/05e/05e-kapi-kontrol-devre.png","./atlas/05e/05e-kas-igcigi-kesit.png","./atlas/05e/05e-ltp-erken.png","./atlas/05e/05e-ltp-gec.png","./atlas/05e/05e-refleks-arki.png","./atlas/05e/05e-spinal-duyu-yollari.png","./atlas/06a/06a-akut-yanit.jpg","./atlas/06a/06a-doku-onarimi.jpg","./atlas/06a/06a-kas-lifi.jpg","./atlas/06a/06a-kikirdak-histoloji.jpg","./atlas/06a/06a-lokositler.png","./atlas/06a/06a-notrofil.png","./atlas/06a/06a-sinovyal-eklem.jpg","./atlas/06a/06a-uydu-hucre.png","./atlas/06b/06b-asil-anatomi.jpg","./atlas/06b/06b-humerus-kallus.jpg","./atlas/06b/06b-kirik-evreleri.jpg","./atlas/06b/06b-kirik-geometrisi.jpg","./atlas/06b/06b-ligament-anatomi.jpg","./atlas/06b/06b-orgu-kemik.jpg","./atlas/06b/06b-plak-tespiti.jpg","./atlas/06b/06b-tendon-mikro.png","./atlas/06c/06c-atelektazi.png","./atlas/06c/06c-atrofi.jpg","./atlas/06c/06c-basi-bolgeleri.png","./atlas/06c/06c-dvt.png","./atlas/06c/06c-el-hijyeni.jpg","./atlas/06c/06c-emboli.png","./atlas/06c/06c-kemik-kaybi.png","./atlas/06c/06c-ven-pompasi.jpg","./atlas/06d/06d-botulinum-kavsak.png","./atlas/06d/06d-cox-prostaglandin.jpg","./atlas/06d/06d-gaba-reseptor.png","./atlas/06d/06d-koagulasyon-antikoagulan.png","./atlas/06d/06d-levodopa-on-off.jpg","./atlas/06d/06d-parkinson-substansiya-nigra.png","./atlas/06d/06d-sempatik-kalp.png","./atlas/06d/06d-statin-mevalonat.jpg","./atlas/06d/06d-tendinopati-patoloji.jpg","./atlas/06d/06d-tendon-florokinolon.jpg","./atlas/07a/07a-ely-test.jpg","./atlas/07a/07a-hamstring-90-90.jpg","./atlas/07a/07a-modifiye-thomas.jpg","./atlas/07a/07a-ober-test.jpg","./atlas/07a/07a-pektoralis-minor-noktalar.jpg","./atlas/07a/07a-ucs-egzersiz-lwty.jpg","./atlas/07a/715_Vertebral_Column.jpg","./atlas/07a/717_Abnormal_Curves_of_Vertebral_Column.jpg","./atlas/07a/Adult_Flatfoot.JPG","./atlas/07a/Genu_valgum_and_Genu_Varum.jpg","./atlas/07a/Initial_diagnosis_of_scoliosis_with_adams_test_and_x-rays.jpg","./atlas/07b/07b-alt-ekstremite-eha.jpg","./atlas/07b/07b-ayak-bilegi-kapsul.png","./atlas/07b/07b-dirsek-kapsul.png","./atlas/07b/07b-diz-eklemi.jpg","./atlas/07b/07b-el-bilegi-baglar.png","./atlas/07b/07b-gonyometre-uygulama.jpg","./atlas/07b/07b-hareket-tipleri-1.jpg","./atlas/07b/07b-hareket-tipleri-2.jpg","./atlas/07b/07b-kalca-eklemi.png","./atlas/07b/07b-omuz-kapsul.png","./atlas/07b/07b-servikal-c1c2.png","./atlas/07b/07b-vucut-duzlemleri.jpg","./atlas/07c/07c-hhd-el-bilegi.jpg","./atlas/07c/07c-hhd-kalca-kayis.jpg","./atlas/07c/07c-izokinetik-test.jpg","./atlas/07c/07c-jamar-dinamometre.jpg","./atlas/07c/07c-kalca-kaslari.jpg","./atlas/07c/07c-kavrama-dinamometri.jpg","./atlas/07c/07c-mmt-kalca.jpg","./atlas/07c/07c-omuz-ir-er-mmt.jpg","./atlas/07c/07c-omuz-kaslari.jpg","./atlas/07c/07c-onkol-el-kaslari.jpg","./atlas/07d/07d-duyu-testi-pmc.jpg","./atlas/07d/07d-edema-fo8-volumeter-2.jpg","./atlas/07d/1417_Ascending_Pathways_of_Spinal_Cord.jpg","./atlas/07d/1421_Sensory_Homunculus.jpg","./atlas/07d/1611_Dermatomes-02.jpg","./atlas/07d/2-point_orientation_discrimination_(2POD)_compared_to_traditional_two-point_discrimination_(2PD).jpg","./atlas/07d/514_Light_Micrograph_of_a_Meissner_Corpuscle.jpg","./atlas/07d/ASIS_02_anterior_view.png","./atlas/07d/Blausen_0808_Skin_TactileCorpuscle.png","./atlas/07d/WVSOM_Pacinian_Corpuscle.JPG","./atlas/07e/07e-agri-dort-asama.png","./atlas/07e/07e-glia-santral-sensitizasyon.jpg","./atlas/07e/07e-inen-agri-modulasyonu.jpg","./atlas/07e/07e-nosiseplastik-siniflama.jpg","./atlas/07e/07e-periferik-sensitizasyon.jpg","./atlas/07e/07e-sayisal-sozel-agri-olcegi.png","./atlas/07e/07e-serbest-sinir-sonlanmasi.png","./atlas/07e/07e-spinal-iletim-devresi.png","./atlas/07e/07e-spinotalamik-traktus.jpg","./atlas/07e/07e-yansiyan-agri-haritasi.jpg","./atlas/gray/gray207-clean.jpg","./atlas/gray/gray207.jpg","./atlas/klinik/603_Anatomy_of_Long_Bone.jpg","./atlas/klinik/Blausen_0801_SkeletalMuscle.png","./atlas/klinik/Illu_muscle_structure.jpg","./atlas/vakalar/2201_Anatomy_of_the_Lymphatic_System.jpg","./atlas/vakalar/501_Structure_of_the_skin.jpg"];
const NOTE_ASSETS = ["./data/notes/01_Lokomotor_Anatomi_ve_Doku_Biyomekanigi.json","./data/notes/01b_Vertebral_Kolon_ve_Govde_Anatomisi.json","./data/notes/01c_Omuz_Kusagi_ve_Glenohumeral_Kompleks.json","./data/notes/01d_Dirsek_ve_Onkol_Anatomisi.json","./data/notes/01e_El_Bilegi_ve_El_Anatomisi.json","./data/notes/01f_Brakiyal_Pleksus_ve_Ust_Ekstremite_Sinirleri.json","./data/notes/02a_Membran_ve_Aksiyon_Potansiyeli.json","./data/notes/02b_Noromuskuler_Kavsak_ve_Kasilma_Eslesmesi.json","./data/notes/02c_Motor_Unite_ve_Kas_Mekanigi.json","./data/notes/02d_Kardiyopulmoner_ve_Otonom_Fizyoloji.json","./data/notes/02e_Endokrin_Termoregulasyon_ve_Sistem_Fizyolojisi.json","./data/notes/04a_Pelvis_ve_Kalca_Anatomisi.json","./data/notes/04b_Uyluk_ve_Diz_Anatomisi.json","./data/notes/04c_Bacak_ve_Ayak_Anatomisi.json","./data/notes/04d_Lumbosakral_Pleksus_ve_Alt_Sinirler.json","./data/notes/04e_Bas_Boyun_TME_ve_Yutma_Anatomisi.json","./data/notes/04f_Toraks_Kardiyopulmoner_Topografi.json","./data/notes/05a_Korteks_Vaskuler_ve_BOS.json","./data/notes/05b_Omurilik_Traktuslari_ve_Sendromlar.json","./data/notes/05c_Beyin_Sapi_ve_Kranyal_Sinirler.json","./data/notes/05d_Bazal_Gangliyon_ve_Serebellum.json","./data/notes/05e_Refleksler_Agri_ve_Noroplastisite.json","./data/notes/06a_Inflamasyon_ve_Doku_Tipleri_Iyilesme.json","./data/notes/06b_Kirik_ve_Tendon_Iyilesme_Biyolojisi.json","./data/notes/06c_Immobilizasyon_ve_Enfeksiyon_Korunma.json","./data/notes/06d_FTR_Farmakolojisi_ve_Egzersiz_Etkilesimi.json","./data/notes/07a_Postur_Analizi_ve_Kisalik_Testleri.json","./data/notes/07b_Gonyometri_ve_Normal_EHA.json","./data/notes/07c_Manuel_Kas_Testi_ve_Kuvvet.json","./data/notes/07d_Antropometri_ve_Duyu_Degerlendirmesi.json","./data/notes/07e_Agri_Degerlendirmesi_ve_Mekanizmalari.json"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting()),
  );
});

async function cacheList(urls, notify, msgType = "ATLAS_PROGRESS") {
  const cache = await caches.open(CACHE_NAME);
  let cached = 0;
  const total = urls.length;
  const sendProgress = async (done) => {
    if (!notify) return;
    const clients = await self.clients.matchAll({ type: "window" });
    for (const c of clients) c.postMessage({ type: msgType, cached, total, done });
  };
  const missing = [];
  for (const url of urls) {
    const hit = await cache.match(url, { ignoreSearch: true });
    if (hit) cached++;
    else missing.push(url);
  }
  await sendProgress(missing.length === 0);
  const CONCURRENCY = 4;
  for (let i = 0; i < missing.length; i += CONCURRENCY) {
    const batch = missing.slice(i, i + CONCURRENCY);
    await Promise.allSettled(batch.map(async (url) => {
      try {
        const res = await fetch(url);
        if (res.ok) { await cache.put(url, res); cached++; }
      } catch { /* çevrimdışı */ }
    }));
    await sendProgress(i + CONCURRENCY >= missing.length);
  }
  await sendProgress(true);
}

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith(CACHE_PREFIX) && k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "CACHE_ATLAS") {
    event.waitUntil(cacheList([...ATLAS_ASSETS, ...NOTE_ASSETS], true, "ATLAS_PROGRESS"));
  } else if (event.data && event.data.type === "CACHE_ASSETS" && Array.isArray(event.data.urls)) {
    event.waitUntil(cacheList(event.data.urls, true, "ASSETS_PROGRESS"));
  }
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.includes("/api/")) return;

  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put("./index.html", copy));
          }
          return res;
        })
        .catch(() => caches.match("./index.html").then((r) => r || caches.match("./"))),
    );
    return;
  }

  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy));
        }
        return res;
      });
    }),
  );
});
