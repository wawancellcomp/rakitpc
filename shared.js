// Data & fungsi utilitas bersama (aman untuk repo publik — tanpa harga modal/link pembelian)

export const PACKAGE_STAGES = [
  { key: "belum_dipesan", label: "Belum Dipesan", short: "Belum" },
  { key: "dikemas", label: "Dikemas", short: "Kemas" },
  { key: "dikirim", label: "Dikirim", short: "Kirim" },
  { key: "transit", label: "Transit", short: "Transit" },
  { key: "diantar", label: "Diantar Kurir", short: "Antar" },
  { key: "tiba", label: "Tiba", short: "Tiba" },
  { key: "dites", label: "Sudah Dites", short: "Dites" }
];

export const BUYER_ITEM_STAGES = [
  { key: "menunggu_serah", label: "Menunggu Diserahkan", short: "Tunggu" },
  { key: "diterima", label: "Sudah Diterima", short: "Terima" },
  { key: "cek_ok", label: "Cek Suhu OK", short: "Cek OK" },
  { key: "terpasang", label: "Terpasang", short: "Pasang" }
];

export const SERVICE_STAGES = [
  { key: "menunggu_part", label: "Menunggu Komponen", short: "Tunggu" },
  { key: "dirakit", label: "Sedang Dirakit", short: "Rakit" },
  { key: "tes_nyala", label: "Tes Nyala & Stress Test", short: "Tes" },
  { key: "siap_ambil", label: "Siap Diambil", short: "Siap" }
];

export function getStagesForItem(item) {
  if (item.category === "milik_pembeli") return BUYER_ITEM_STAGES;
  if (item.category === "jasa") return SERVICE_STAGES;
  return PACKAGE_STAGES;
}

export function getStageIndex(item) {
  const stages = getStagesForItem(item);
  const idx = stages.findIndex(s => s.key === item.status);
  return idx >= 0 ? idx : 0;
}

export function getStageLabel(item, statusKey) {
  const key = statusKey || item.status;
  const all = [...PACKAGE_STAGES, ...BUYER_ITEM_STAGES, ...SERVICE_STAGES];
  const found = all.find(s => s.key === key);
  return found ? found.label : key || "Belum Dipesan";
}

export function isItemCompleted(item) {
  if (item.category === "milik_pembeli") {
    return ["diterima", "cek_ok", "terpasang"].includes(item.status);
  }
  if (item.category === "jasa") {
    return item.status === "siap_ambil";
  }
  return ["tiba", "dites"].includes(item.status);
}

export function isItemShipping(item) {
  return ["dikemas", "dikirim", "transit", "diantar"].includes(item.status);
}

export function statusBadgeClass(status) {
  if (["tiba", "dites", "cek_ok", "terpasang", "siap_ambil"].includes(status)) return "badge-ok";
  if (["dikirim", "transit", "diantar", "dirakit", "tes_nyala"].includes(status)) return "badge-transit";
  if (["dikemas", "diterima"].includes(status)) return "badge-pack";
  if (["menunggu_serah", "menunggu_part"].includes(status)) return "badge-buyer";
  return "badge-wait";
}

export const COURIERS = [
  { key: "", label: "— Pilih Kurir —", url: "" },
  { key: "spx", label: "SPX Express (Shopee)", url: "https://spx.co.id/" },
  { key: "jne", label: "JNE", url: "https://www.jne.co.id/tracking-package" },
  { key: "jnt", label: "J&T Express", url: "https://jet.co.id/track" },
  { key: "jnt_cargo", label: "J&T Cargo", url: "" },
  { key: "sicepat", label: "SiCepat", url: "https://www.sicepat.com/checkAwb" },
  { key: "anteraja", label: "AnterAja", url: "https://anteraja.id/id/tracking" },
  { key: "idexpress", label: "ID Express", url: "https://idexpress.com/tracking" },
  { key: "pos", label: "Pos Indonesia", url: "https://www.posindonesia.co.id/id/tracking" },
  { key: "tiki", label: "TIKI", url: "https://www.tiki.id/id/track" },
  { key: "lion", label: "Lion Parcel", url: "https://lionparcel.com/track/stt" },
  { key: "ninja", label: "Ninja Xpress", url: "https://www.ninjaxpress.co/id-id/tracking" },
  { key: "langsung", label: "Antar Langsung / Toko", url: "" },
  { key: "lainnya", label: "Lainnya", url: "" }
];

export function getCourierLabel(key) {
  const found = COURIERS.find(c => c.key === key);
  return found && found.key ? found.label : key || "-";
}

export function getCourierUrl(key) {
  const found = COURIERS.find(c => c.key === key);
  return found ? found.url : "";
}

export function getCekResiUrl(resi) {
  const base = "https://cekresi.com/";
  const q = (resi || "").trim();
  return q ? base + "?noresi=" + encodeURIComponent(q) : base;
}

export function get17TrackUrl(resi) {
  const base = "https://t.17track.net/id";
  const q = (resi || "").trim();
  return q ? base + "#nums=" + encodeURIComponent(q) : base;
}

export function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function safeUrl(url) {
  const s = String(url ?? "").trim();
  if (/^https?:\/\//i.test(s)) return s;
  return "";
}

export function formatIDR(num) {
  const n = Number(num) || 0;
  return "Rp" + n.toLocaleString("id-ID");
}

export function formatDateTimeID(iso) {
  if (!iso) return "-";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return String(iso);
  return d.toLocaleString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }) + " WIB";
}

export function showToast(msg, type = "info") {
  let box = document.getElementById("toast-box");
  if (!box) {
    box = document.createElement("div");
    box.id = "toast-box";
    document.body.appendChild(box);
  }
  const el = document.createElement("div");
  el.className = `toast toast-${type}`;
  el.textContent = msg;
  box.appendChild(el);
  setTimeout(() => el.classList.add("show"), 10);
  setTimeout(() => {
    el.classList.remove("show");
    setTimeout(() => el.remove(), 260);
  }, 2800);
}

export async function copyText(text) {
  const t = String(text ?? "").trim();
  if (!t) return false;
  try {
    await navigator.clipboard.writeText(t);
    return true;
  } catch {
    const ta = document.createElement("textarea");
    ta.value = t;
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  }
}

export const DEFAULT_PROJECT = {
  title: "PC Gaming Ryzen 5 5500",
  subtitle: "Full Set Siap Pakai • VGA Radeon RX 480 (Unit Milik Pembeli)",
  buyerLabel: "Pesanan Rakitan PC",
  packagePrice: 10155000,
  dpPercent: 80,
  dpAmount: 8124000,
  dpStatus: "Menunggu DP / Konfirmasi",
  buildNote: "Estimasi pengiriman Jakarta ±4–8 hari & Medan ±2–3 hari. Harga paket di luar ongkos kirim & packing kayu.",
  updatedAt: new Date().toISOString()
};

export const DEFAULT_PUBLIC_ORDERS = [
  {
    id: "01-cpu",
    sortOrder: 1,
    component: "Processor",
    productName: "AMD Ryzen 5 5500 Box (6 Core / 12 Thread + Wraith Stealth Cooler)",
    category: "utama",
    origin: "Jakarta",
    buyerPrice: 2025000,
    enabled: true,
    status: "belum_dipesan",
    courier: "",
    trackingNumber: "",
    lastLocation: "",
    eta: "",
    publicNote: "Varian Box resmi + kipas bawaan Wraith Stealth.",
    imageUrl: "",
    specs: "",
    history: []
  },
  {
    id: "02-mobo",
    sortOrder: 2,
    component: "Motherboard",
    productName: "ASRock A520M-HVS (Socket AM4, Micro-ATX, DDR4)",
    category: "utama",
    origin: "Jakarta",
    buyerPrice: 1070000,
    enabled: true,
    status: "belum_dipesan",
    courier: "",
    trackingNumber: "",
    lastLocation: "",
    eta: "",
    publicNote: "Konfirmasi BIOS Ryzen 5000 Ready.",
    imageUrl: "",
    specs: "",
    history: []
  },
  {
    id: "03-vga",
    sortOrder: 3,
    component: "VGA / GPU",
    productName: "AMD Radeon RX 480 (Unit Milik Pembeli)",
    category: "milik_pembeli",
    origin: "Milik Pembeli",
    buyerPrice: 0,
    enabled: true,
    status: "menunggu_serah",
    courier: "",
    trackingNumber: "",
    lastLocation: "",
    eta: "",
    publicNote: "Diserahkan saat komponen lain mulai tiba untuk dipasang & uji suhu.",
    imageUrl: "",
    specs: "",
    history: []
  },
  {
    id: "04-ram",
    sortOrder: 4,
    component: "RAM",
    productName: "CUBE GAMING Saber 16GB (2×8GB) DDR4 3200MHz",
    category: "utama",
    origin: "Jakarta",
    buyerPrice: 2410000,
    enabled: true,
    status: "belum_dipesan",
    courier: "",
    trackingNumber: "",
    lastLocation: "",
    eta: "",
    publicNote: "Konfigurasi Dual-Channel.",
    imageUrl: "",
    specs: "",
    history: []
  },
  {
    id: "05-ssd",
    sortOrder: 5,
    component: "SSD NVMe",
    productName: "VENOMRX SSD NVMe 512GB (PCIe Gen 3.0)",
    category: "utama",
    origin: "Jakarta",
    buyerPrice: 1455000,
    enabled: true,
    status: "belum_dipesan",
    courier: "",
    trackingNumber: "",
    lastLocation: "",
    eta: "",
    publicNote: "M.2 2280 untuk sistem & game.",
    imageUrl: "",
    specs: "",
    history: []
  },
  {
    id: "06-psu",
    sortOrder: 6,
    component: "PSU",
    productName: "MSI MAG A550BN 550W — 80+ Bronze",
    category: "utama",
    origin: "Jakarta",
    buyerPrice: 890000,
    enabled: true,
    status: "belum_dipesan",
    courier: "",
    trackingNumber: "",
    lastLocation: "",
    eta: "",
    publicNote: "Konektor PCIe 6+2 pin untuk Radeon RX 480.",
    imageUrl: "",
    specs: "",
    history: []
  },
  {
    id: "07-casing",
    sortOrder: 7,
    component: "Casing",
    productName: "VURRION MAZE + 3 Fan RGB (Tempered Glass)",
    category: "utama",
    origin: "Medan",
    buyerPrice: 520000,
    enabled: true,
    status: "belum_dipesan",
    courier: "",
    trackingNumber: "",
    lastLocation: "",
    eta: "",
    publicNote: "Airflow 3 fan, panel samping tempered glass.",
    imageUrl: "",
    specs: "",
    history: []
  },
  {
    id: "08-monitor",
    sortOrder: 8,
    component: "Monitor",
    productName: "Lenovo L22-42 — 22\" IPS Full HD 100Hz",
    category: "utama",
    origin: "Medan",
    buyerPrice: 1320000,
    enabled: true,
    status: "belum_dipesan",
    courier: "",
    trackingNumber: "",
    lastLocation: "",
    eta: "",
    publicNote: "1920×1080 IPS 99% sRGB (tanpa speaker internal).",
    imageUrl: "",
    specs: "",
    history: []
  },
  {
    id: "09-kbm",
    sortOrder: 9,
    component: "Keyboard + Mouse",
    productName: "TaffGEAR Gaming Keyboard LED + Mouse 832",
    category: "utama",
    origin: "Medan",
    buyerPrice: 165000,
    enabled: true,
    status: "belum_dipesan",
    courier: "",
    trackingNumber: "",
    lastLocation: "",
    eta: "",
    publicNote: "Paket kabel USB siap pakai.",
    imageUrl: "",
    specs: "",
    history: []
  },
  {
    id: "10-rakit",
    sortOrder: 10,
    component: "Jasa Rakit & Instalasi",
    productName: "Perakitan rapi, instalasi OS/driver dasar & uji nyala",
    category: "jasa",
    origin: "Workshop",
    buyerPrice: 300000,
    enabled: true,
    status: "menunggu_part",
    courier: "",
    trackingNumber: "",
    lastLocation: "",
    eta: "",
    publicNote: "Termasuk tes nyala & pengecekan suhu RX 480 pembeli sebelum pelunasan.",
    imageUrl: "",
    specs: "",
    history: []
  },
  {
    id: "11-opt-usb-wifi",
    sortOrder: 11,
    component: "USB Wi-Fi (5GHz)",
    productName: "Tenda U11 AX900 Wi-Fi 6 Dual-Band",
    category: "opsional",
    origin: "Jakarta",
    buyerPrice: 190000,
    enabled: false,
    status: "belum_dipesan",
    courier: "",
    trackingNumber: "",
    lastLocation: "",
    eta: "",
    publicNote: "Opsional — aktifkan jika pembeli memilih item ini.",
    imageUrl: "",
    specs: "",
    history: []
  },
  {
    id: "12-opt-pcie-wifi",
    sortOrder: 12,
    component: "Wi-Fi Card PCIe (5GHz)",
    productName: "TP-Link Archer T2E AC600 Dual-Band",
    category: "opsional",
    origin: "Jakarta",
    buyerPrice: 275000,
    enabled: false,
    status: "belum_dipesan",
    courier: "",
    trackingNumber: "",
    lastLocation: "",
    eta: "",
    publicNote: "Opsional — aktifkan jika pembeli memilih item ini.",
    imageUrl: "",
    specs: "",
    history: []
  },
  {
    id: "13-opt-speaker",
    sortOrder: 13,
    component: "Speaker PC",
    productName: "POPCORN CS008ARGB 10W RGB (USB + AUX)",
    category: "opsional",
    origin: "Jakarta",
    buyerPrice: 135000,
    enabled: false,
    status: "belum_dipesan",
    courier: "",
    trackingNumber: "",
    lastLocation: "",
    eta: "",
    publicNote: "Opsional — monitor belum memiliki speaker bawaan.",
    imageUrl: "",
    specs: "",
    history: []
  },
  {
    id: "14-opt-headset",
    sortOrder: 14,
    component: "Headset Gaming",
    productName: "Fantech FLASH HQ53 (Driver 50mm + Mic)",
    category: "opsional",
    origin: "Jakarta",
    buyerPrice: 155000,
    enabled: false,
    status: "belum_dipesan",
    courier: "",
    trackingNumber: "",
    lastLocation: "",
    eta: "",
    publicNote: "Opsional — colokan dual 3.5mm audio & mic terpisah.",
    imageUrl: "",
    specs: "",
    history: []
  },
  {
    id: "15-opt-mousepad",
    sortOrder: 15,
    component: "Mousepad Gaming",
    productName: "Fantech MP64 Basic XL (64 × 21 cm)",
    category: "opsional",
    origin: "Jakarta",
    buyerPrice: 35000,
    enabled: false,
    status: "belum_dipesan",
    courier: "",
    trackingNumber: "",
    lastLocation: "",
    eta: "",
    publicNote: "Opsional — alas karet anti-slip.",
    imageUrl: "",
    specs: "",
    history: []
  },
  {
    id: "16-opt-hdmi",
    sortOrder: 16,
    component: "Kabel HDMI 2.0",
    productName: "Jasoz HDMI 2.0 4K 60Hz (1.5 Meter)",
    category: "opsional",
    origin: "Jakarta",
    buyerPrice: 35000,
    enabled: false,
    status: "belum_dipesan",
    courier: "",
    trackingNumber: "",
    lastLocation: "",
    eta: "",
    publicNote: "Opsional — cadangan jika paket monitor tanpa kabel HDMI.",
    imageUrl: "",
    specs: "",
    history: []
  }
];
