export default function Home() {
  return (
    <main className="min-h-screen bg-slate-900 text-white flex flex-col justify-between p-8 font-sans">
      {/* Header / Navbar */}
      <header className="flex justify-between items-center max-w-5xl w-full mx-auto py-4">
        <h1 className="text-2xl font-bold tracking-wider text-cyan-400">
          Pengarsipan surat
        </h1>
        <nav className="space-x-6 text-sm text-slate-300">
          <a href="#fitur" className="hover:text-cyan-400 transition">Fitur</a>
          <a href="#tentang" className="hover:text-cyan-400 transition">Tentang</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="max-w-3xl mx-auto text-center my-20">
        <span className="bg-cyan-500/10 text-cyan-400 text-xs font-semibold px-3 py-1 rounded-full border border-cyan-500/20">
          Tugas ujian akhir semister
        </span>
        <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tight mt-6 mb-4">
          Selamat Datang di Pengarsipan surat pemerintah
        </h2>
        <p className="text-slate-400 text-lg mb-8 leading-relaxed">
          Halaman ini dibuat menggunakan fungsi <code className="text-cyan-400 bg-slate-800 px-2 py-1 rounded">Home()</code> di Next.js dan dirancang memanfaatkan Tailwind CSS.
        </p>
        <div className="flex justify-center gap-4">
          <button className="bg-cyan-500 hover:bg-cyan-600 text-slate-900 font-semibold px-6 py-3 rounded-lg transition shadow-lg shadow-cyan-500/20">
            Eksplorasi surat
          </button>
          <button className="border border-slate-700 hover:bg-slate-800 text-slate-300 font-semibold px-6 py-3 rounded-lg transition">
            Uploud surat
          </button>
        </div>
      </section>

      {/* Grid Fitur */}
      <section id="fitur" className="max-w-5xl mx-auto w-full grid grid-cols-1 md:grid-cols-3 gap-6 my-10">
        <div className="bg-slate-800/50 border border-slate-700/50 p-6 rounded-xl">
          <h3 className="text-xl font-bold mb-2 text-cyan-400">Surat Masuk & Keluar</h3>
          <p className="text-slate-400 text-sm">
            Pencatatan dan pendataan dokumen surat masuk serta keluar secara terstruktur dan rapi.
          </p>
        </div>
        <div className="bg-slate-800/50 border border-slate-700/50 p-6 rounded-xl">
          <h3 className="text-xl font-bold mb-2 text-cyan-400">Pencarian Cepat</h3>
          <p className="text-slate-400 text-sm">
            Temukan arsip surat dalam hitungan detik berdasarkan nomor surat, tanggal, atau perihal.
          </p>
        </div>
        <div className="bg-slate-800/50 border border-slate-700/50 p-6 rounded-xl">
          <h3 className="text-xl font-bold mb-2 text-cyan-400">Disposisi & Kategori</h3>
          <p className="text-slate-400 text-sm">
            Pengelompokan arsip berdasarkan jenis surat dan pelacakan status disposisi dengan mudah.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center text-slate-500 text-sm py-6 border-t border-slate-800 max-w-5xl w-full mx-auto mt-10">
        <p>© {new Date().getFullYear()} Praktikum Web - ujian semister</p>
      </footer>
    </main>
  );
}