
import Link from "next/link";

const WHATSAPP = "https://wa.me/6287743313561";

const whatsappMessage = (message: string) =>
  `${WHATSAPP}?text=${encodeURIComponent(message)}`;

const services = [
  {
    number: "01",
    title: "Website Profil Bisnis",
    description:
      "Tampilkan identitas, layanan, dan keunggulan usaha Anda melalui website profesional.",
    icon: "▣",
  },
  {
    number: "02",
    title: "Website Villa & Hotel",
    description:
      "Promosikan penginapan dengan galeri foto, informasi kamar, dan kontak reservasi.",
    icon: "⌂",
  },
  {
    number: "03",
    title: "Website Wisata & Travel",
    description:
      "Tampilkan paket wisata, destinasi, jadwal perjalanan, dan layanan pemesanan.",
    icon: "◇",
  },
  {
    number: "04",
    title: "Website Toko Online",
    description:
      "Perkenalkan produk dan bantu pelanggan menemukan serta memesan produk Anda.",
    icon: "▤",
  },
];

const portfolios = [
  {
    name: "Sembalun Adventure",
    category: "Wisata & Trekking",
    description:
      "Website promosi wisata dan petualangan di kawasan Sembalun.",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900",
    url: "https://sembalun-adventure.vercel.app",
  },
  {
    name: "Website Penginapan",
    category: "Villa & Hospitality",
    description:
      "Konsep website profesional untuk bisnis villa dan penginapan.",
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=900",
    url: "",
  },
  {
    name: "Website Bisnis Lokal",
    category: "Company Profile",
    description:
      "Konsep digital untuk memperkenalkan dan mengembangkan usaha lokal.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900",
    url: "",
  },
];

const consultationServices = [
  {
    title: "Website Bisnis",
    description:
      "Website profesional untuk memperkenalkan usaha, layanan, dan identitas bisnis Anda.",
  },
  {
    title: "Website Penginapan",
    description:
      "Website villa, hotel, homestay, dan penginapan dengan galeri serta informasi reservasi.",
  },
  {
    title: "Website Khusus",
    description:
      "Pengembangan website dengan fitur dan sistem sesuai kebutuhan bisnis Anda.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#17452f] text-xl font-bold text-white">
              SD
            </div>
            <div>
              <p className="text-lg font-extrabold tracking-wide text-[#17452f]">
                SEMBALUN DIGITAL
              </p>
              <p className="text-[10px] tracking-[3px] text-slate-500">
                SOLUSI DIGITAL BISNIS
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 text-sm font-medium lg:flex">
            <a href="#beranda" className="hover:text-[#b18a4a]">
              Beranda
            </a>
            <a href="#layanan" className="hover:text-[#b18a4a]">
              Layanan
            </a>
            <a href="#portofolio" className="hover:text-[#b18a4a]">
              Portofolio
            </a>
            <a href="#tentang" className="hover:text-[#b18a4a]">
              Tentang
            </a>
            <a href="#konsultasi" className="hover:text-[#b18a4a]">
              Konsultasi
            </a>
          </nav>

          <a
            href={whatsappMessage(
              "Halo Sembalun Digital, saya ingin konsultasi pembuatan website."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-[#17452f] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#23613f]"
          >
            Hubungi Kami
          </a>
        </div>
      </header>

      {/* HERO */}
      <section id="beranda" className="relative overflow-hidden bg-[#123c2b]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2 md:py-32">
          <div className="relative z-10">
            <p className="mb-6 text-sm font-semibold tracking-[4px] text-[#d7b879]">
              MITRA DIGITAL BISNIS ANDA
            </p>

            <h1 className="text-4xl font-extrabold leading-tight text-white md:text-6xl">
              Jasa Pembuatan Website
              <span className="block text-[#d7b879]">
                Profesional di Lombok.
              </span>
            </h1>

            <p className="mt-7 max-w-lg text-base leading-8 text-slate-300">
              Sembalun Digital membantu usaha di Sembalun dan Lombok memiliki
              website profesional untuk memperkenalkan bisnis, menjangkau
              pelanggan, dan berkembang di dunia digital.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#layanan"
                className="rounded-lg bg-[#d7b879] px-7 py-4 font-bold text-[#173d2c] transition hover:bg-white"
              >
                Lihat Layanan Kami
              </a>
              <a
                href="#portofolio"
                className="rounded-lg border border-white/40 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
              >
                Lihat Portofolio
              </a>
            </div>

            <div className="mt-14 flex flex-wrap gap-10 border-t border-white/20 pt-8">
              <div>
                <p className="text-2xl font-bold text-white">Lokal</p>
                <p className="mt-1 text-xs text-slate-400">
                  Berbasis Lombok
                </p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">Modern</p>
                <p className="mt-1 text-xs text-slate-400">
                  Desain Profesional
                </p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">Digital</p>
                <p className="mt-1 text-xs text-slate-400">
                  Solusi Bisnis
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-5 rounded-3xl bg-[#d7b879]/10 blur-2xl" />
            <img
              src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200"
              alt="Ilustrasi website profesional untuk bisnis di Sembalun dan Lombok"
              className="relative h-[420px] w-full rounded-2xl object-cover shadow-2xl md:h-[520px]"
            />
            <div className="absolute -bottom-5 -left-5 rounded-xl bg-white p-5 shadow-xl">
              <p className="text-sm font-bold text-[#17452f]">
                Solusi Digital Profesional
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Untuk bisnis yang ingin berkembang
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="layanan" className="bg-[#f8faf8] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="text-sm font-bold tracking-[3px] text-[#b18a4a]">
              LAYANAN KAMI
            </p>
            <h2 className="mt-4 text-3xl font-extrabold text-[#17452f] md:text-4xl">
              Jasa Pembuatan Website untuk Bisnis Anda
            </h2>
            <p className="mt-5 leading-7 text-slate-500">
              Kami menyediakan layanan pembuatan website profesional di
              Sembalun dan Lombok yang dirancang sesuai kebutuhan dan
              karakter bisnis Anda.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <div
                key={service.number}
                className="rounded-2xl border border-slate-100 bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#eaf1ec] text-3xl text-[#17452f]">
                  {service.icon}
                </div>
                <p className="mt-7 text-xs font-bold tracking-widest text-[#b18a4a]">
                  {service.number}
                </p>
                <h3 className="mt-3 text-lg font-bold text-[#17452f]">
                  {service.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-slate-500">
                  {service.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <a
              href={whatsappMessage(
                "Halo Sembalun Digital, saya ingin mengetahui layanan pembuatan website."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-lg bg-[#17452f] px-8 py-4 font-semibold text-white transition hover:bg-[#23613f]"
            >
              Tanyakan Layanan Kami
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="tentang" className="px-6 py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">
          <div>
            <img
              src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200"
              alt="Ilustrasi kerja sama dalam pengembangan website bisnis lokal"
              className="h-[420px] w-full rounded-2xl object-cover"
            />
          </div>

          <div>
            <p className="text-sm font-bold tracking-[3px] text-[#b18a4a]">
              TENTANG KAMI
            </p>
            <h2 className="mt-5 text-3xl font-extrabold leading-tight text-[#17452f] md:text-4xl">
              Membantu Bisnis Lokal Tampil Lebih Profesional.
            </h2>
            <p className="mt-6 leading-8 text-slate-600">
              Sembalun Digital hadir untuk membantu pelaku usaha di Sembalun
              dan Lombok memanfaatkan teknologi digital melalui website
              yang modern, informatif, dan mudah digunakan.
            </p>
            <p className="mt-4 leading-8 text-slate-600">
              Kami percaya setiap bisnis memiliki potensi untuk berkembang
              dan menjangkau lebih banyak pelanggan melalui internet.
            </p>
            <a
              href={whatsappMessage(
                "Halo Sembalun Digital, saya ingin konsultasi website untuk bisnis saya."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-block rounded-lg bg-[#17452f] px-7 py-4 font-semibold text-white hover:bg-[#23613f]"
            >
              Konsultasikan Website Anda
            </a>
          </div>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section id="portofolio" className="bg-[#f8faf8] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-sm font-bold tracking-[3px] text-[#b18a4a]">
              PORTOFOLIO
            </p>
            <h2 className="mt-4 text-3xl font-extrabold text-[#17452f] md:text-4xl">
              Karya dan Konsep Website
            </h2>
            <p className="mt-4 text-slate-500">
              Contoh pengembangan website untuk berbagai kebutuhan bisnis.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {portfolios.map((item) => (
              <div
                key={item.name}
                className="overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
              >
                <img
                  src={item.image}
                  alt={`${item.name} - contoh website profesional Sembalun Digital`}
                  className="h-56 w-full object-cover"
                />
                <div className="p-7">
                  <p className="text-xs font-bold uppercase tracking-widest text-[#b18a4a]">
                    {item.category}
                  </p>
                  <h3 className="mt-3 text-xl font-bold text-[#17452f]">
                    {item.name}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {item.description}
                  </p>
                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-block text-sm font-bold text-[#17452f] hover:text-[#b18a4a]"
                    >
                      Kunjungi Website →
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-xs text-slate-400">
            Beberapa gambar merupakan ilustrasi konsep portofolio.
          </p>
        </div>
      </section>

      {/* KONSULTASI */}
      <section id="konsultasi" className="px-6 py-24">
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-sm font-bold tracking-[3px] text-[#b18a4a]">
            KONSULTASI PROYEK
          </p>

          <h2 className="mt-4 text-3xl font-extrabold text-[#17452f] md:text-4xl">
            Website Sesuai Kebutuhan Bisnis Anda
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-500">
            Setiap bisnis memiliki kebutuhan yang berbeda. Ceritakan ide
            dan kebutuhan website Anda kepada kami. Kami akan membantu
            menemukan solusi digital yang tepat.
          </p>

          <div className="mt-12 grid gap-6 text-left md:grid-cols-3">
            {consultationServices.map((item, index) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-100 bg-[#f8faf8] p-8"
              >
                <p className="text-xs font-bold tracking-widest text-[#b18a4a]">
                  0{index + 1}
                </p>
                <h3 className="mt-4 text-xl font-bold text-[#17452f]">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-slate-500">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <a
            href={whatsappMessage(
              "Halo Sembalun Digital, saya ingin konsultasi mengenai pembuatan website dan penawaran layanan."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-block rounded-lg bg-[#17452f] px-9 py-4 font-bold text-white transition hover:bg-[#23613f]"
          >
            Konsultasi Melalui WhatsApp
          </a>
        </div>
      </section>

      {/* CONTACT */}
      <section id="kontak" className="bg-[#123c2b] px-6 py-24">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-bold tracking-[3px] text-[#d7b879]">
            HUBUNGI KAMI
          </p>

          <h2 className="mt-5 text-3xl font-extrabold leading-tight text-white md:text-5xl">
            Siap Mengembangkan Bisnis Anda?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-300">
            Mulai langkah digital bisnis Anda bersama Sembalun Digital.
            Hubungi kami untuk mendiskusikan kebutuhan proyek Anda.
          </p>

          <a
            href={whatsappMessage(
              "Halo Sembalun Digital, saya ingin berkonsultasi mengenai pembuatan website."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-block rounded-lg bg-[#d7b879] px-9 py-4 font-bold text-[#173d2c] transition hover:bg-white"
          >
            Hubungi Kami Sekarang
          </a>

          <p className="mt-5 text-xs text-slate-400">
            WhatsApp: 0877-4331-3561
          </p>
          <p className="mt-2 text-xs text-slate-400">
            Sembalun Digital · Sembalun, Lombok, Indonesia
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0b2a1e] px-6 py-8 text-center text-sm text-slate-400">
        <p className="font-bold tracking-wider text-white">
          SEMBALUN DIGITAL
        </p>
        <p className="mt-2">
          Solusi Website Profesional untuk Bisnis Anda.
        </p>
        <p className="mt-5 text-xs">
          © 2026 Sembalun Digital. Hak cipta dilindungi.
        </p>
      </footer>

      {/* FLOATING WHATSAPP */}
      <a
        href={whatsappMessage(
          "Halo Sembalun Digital, saya ingin bertanya tentang layanan pembuatan website."
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Hubungi Sembalun Digital melalui WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-2xl text-white shadow-xl transition hover:scale-110"
      >
        ☎
      </a>
    </main>
  );
}
