export interface ProjectGalleryItem {
  image: string;
  caption: string;
}

export interface ProjectFeature {
  title?: string;
  description: string;
}

export interface Project {
  slug: string;
  category: string;
  title: string;
  detailTitle: string;
  shortDescription: string;
  coverImage: string;
  githubUrl?: string;
  task: string;
  serviceStream: string;
  duration?: string;
  framework?: string;
  technologies: string[];
  overview: string[];
  features: ProjectFeature[];
  gallery: ProjectGalleryItem[];
}

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
  rating: number;
  initials: string;
  gradient: string;
}

export interface Certification {
  issuer: string;
  title: string;
  url: string;
  image: string;
  highlights: string[];
}

export const projects: Project[] = [
  {
    slug: "casaluxe",
    category: "Aplikasi Web",
    title: "Casaluxe Ecommerce Apps",
    detailTitle: "Aplikasi Ecommerce Casaluxe",
    shortDescription:
      "CasaLuxe adalah platform e-commerce yang menyediakan berbagai perlengkapan rumah dengan desain modern dan fungsional.",
    coverImage: "/img/highlight-projects/project-1.JPG",
    githubUrl: "https://github.com/haikal23095/RPL-Project",
    task: "Proyek Kampus (RPL) - Tim",
    serviceStream: "Aplikasi Web",
    duration: "April 2025 - Juni 2025 (3 Bulan)",
    technologies: ["HTML, CSS, JAVASCRIPT", "PHP", "MYSQL"],
    overview: [
      "CasaLuxe adalah platform e-commerce yang menyediakan berbagai perlengkapan rumah dengan desain modern dan fungsional. Aplikasi ini dirancang agar pengguna lebih mudah mencari, membandingkan, dan membeli produk rumah.",
    ],
    features: [
      { description: "Katalog Produk" },
      { description: "Keranjang Belanja" },
      { description: "Dashboard Admin" },
      { description: "Login / Registrasi" },
    ],
    gallery: [
      { image: "/img/projects/casaluxe/casaluxe1.JPG", caption: "Katalog Produk" },
      { image: "/img/projects/casaluxe/casaluxe2.JPG", caption: "Keranjang Belanja" },
      { image: "/img/projects/casaluxe/casaluxe3.JPG", caption: "Dashboard Admin" },
      { image: "/img/projects/casaluxe/casaluxe4.JPG", caption: "Login / Registrasi" },
    ],
  },
  {
    slug: "edoc-fakultas",
    category: "Aplikasi Web",
    title: "Faculty Edoc Apps",
    detailTitle: "Aplikasi Edoc Fakultas",
    shortDescription:
      "Edoc App adalah aplikasi yang digunakan untuk menangani proses bisnis surat-menyurat di lingkungan fakultas.",
    coverImage: "/img/highlight-projects/project-2.JPG",
    githubUrl: "https://github.com/haikal23095/kp-fakultas",
    task: "Proyek Magang Internal - Tim",
    serviceStream: "Aplikasi Web",
    duration: "Agustus 2025 - Desember 2025 (4 Bulan)",
    technologies: ["HTML, CSS, JAVASCRIPT", "Laravel", "MYSQL"],
    overview: [
      "Aplikasi Edoc digunakan untuk menangani proses bisnis surat-menyurat di lingkungan kampus fakultas. Aplikasi ini menangani berbagai proses bisnis mulai dari pengajuan surat keterangan mahasiswa aktif, surat rekomendasi magang, surat keputusan dosen, dan lain sebagainya. Aplikasi ini merupakan replikasi dari proses bisnis di lingkungan Fakultas Teknik, Universitas Trunojoyo Madura.",
    ],
    features: [
      { description: "Login" },
      { description: "Permintaan Dokumen" },
      { description: "Administrasi Dokumen" },
      { description: "Persetujuan" },
    ],
    gallery: [
      { image: "/img/projects/e-doc-apps/kp-1.JPG", caption: "Login" },
      { image: "/img/projects/e-doc-apps/kp-2.JPG", caption: "Permintaan Dokumen" },
      { image: "/img/projects/e-doc-apps/kp-3.JPG", caption: "Administrasi Dokumen" },
      { image: "/img/projects/e-doc-apps/kp-4.JPG", caption: "Persetujuan" },
    ],
  },
  {
    slug: "tfidf-search-engine",
    category: "Aplikasi Web",
    title: "TF-IDF Search Engine Apps",
    detailTitle: "Aplikasi Pencarian dengan TF-IDF",
    shortDescription:
      "Aplikasi web ini menerapkan mesin pencari berbasis TF-IDF, khusus untuk mencari ayat dalam Al-Qur'an.",
    coverImage: "/img/highlight-projects/project-3.JPG",
    githubUrl: "https://github.com/haikal23095/Modif-SearchEngine",
    task: "Proyek Information Retrieval - Tim",
    serviceStream: "Aplikasi Web",
    duration: "April 2025 (1 Minggu)",
    technologies: ["HTML, CSS, JAVASCRIPT", "Laravel", "Algoritma Search Engine TF-IDF"],
    overview: [
      "Aplikasi web ini menerapkan mesin pencari berbasis TF-IDF, khusus untuk mencari ayat dalam Al-Qur'an. Proyek ini dibuat untuk tugas mata kuliah Information Retrieval.",
    ],
    features: [
      { description: "Menampilkan jumlah hasil pencarian" },
      { description: "Perhitungan skor TF-IDF" },
      { description: "Tampilan detail untuk setiap hasil pencarian" },
    ],
    gallery: [
      {
        image: "/img/projects/tfidf-searchengine/tfidf2.JPG",
        caption: "Menampilkan jumlah hasil pencarian",
      },
      {
        image: "/img/projects/tfidf-searchengine/tfidf3.JPG",
        caption: "Perhitungan skor TF-IDF",
      },
      {
        image: "/img/projects/tfidf-searchengine/tfidf4.JPG",
        caption: "Tampilan detail hasil pencarian",
      },
    ],
  },
  {
    slug: "galangan-web",
    category: "Aplikasi Web",
    title: "Galangan Web Apps",
    detailTitle: "Aplikasi Galangan Web",
    shortDescription:
      "Galangan Web adalah aplikasi web yang dirancang untuk mengelola operasional dan administrasi galangan kapal.",
    coverImage: "/img/highlight-projects/project-4.png",
    githubUrl: "https://github.com/haikal4002/GALANGAN_WEBAPPS",
    task: "Proyek Web",
    serviceStream: "Aplikasi Web",
    duration: "1 Bulan",
    technologies: ["Laravel", "Tailwind CSS", "MySQL"],
    overview: [
      "Proyek ini melibatkan pengembangan sistem informasi berbasis web yang dirancang khusus untuk mendukung kebutuhan manajemen operasional toko bangunan. Aplikasi web ini mencakup berbagai modul operasional utama, seperti Manajemen Barang, Manajemen Supplier, Manajemen Stok, Point of Sale (POS), Pencatatan Arus Kas, dan pembuatan laporan bulanan.",
    ],
    features: [
      { description: "Dashboard Interaktif" },
      { description: "Manajemen Data Master" },
      { description: "Manajemen Arus Kas" },
      { description: "Manajemen Laporan" },
    ],
    gallery: [
      { image: "/img/projects/Galangan-web/1.png", caption: "Tangkapan Layar 1" },
      { image: "/img/projects/Galangan-web/2.png", caption: "Tangkapan Layar 2" },
      { image: "/img/projects/Galangan-web/3.png", caption: "Tangkapan Layar 3" },
      { image: "/img/projects/Galangan-web/4.png", caption: "Tangkapan Layar 4" },
    ],
  },
  {
    slug: "mini-erp-ecommerce",
    category: "Aplikasi Web",
    title: "Mini ERP & Ecommerce",
    detailTitle: "Mini ERP & Ecommerce",
    shortDescription:
      "Sistem perencanaan sumber daya perusahaan yang terintegrasi dengan platform e-commerce yang ramah pengguna.",
    coverImage: "/img/highlight-projects/project-5.png",
    task: "Proyek Web & ERP",
    serviceStream: "Aplikasi Web",
    duration: "1 Bulan",
    technologies: ["Laravel", "React Js", "MySQL"],
    overview: [
      "Sistem Mini-ERP adalah aplikasi Enterprise Resource Planning berskala mikro yang dirancang khusus untuk meningkatkan efisiensi operasional toko e-commerce, terutama marketplace digital seperti Shopee, TikTok Shop, dan Tokopedia, serta penjualan offline dan WhatsApp. Aplikasi ini memiliki isolasi data multi-toko dan mengintegrasikan manajemen rantai pasok bahan baku, proses produksi dan perakitan harian, serta perhitungan True Net Profit.",
    ],
    features: [
      { description: "Isolasi Data Multi-Toko" },
      { description: "Katalog Produk & BOM (Produk & BOM)" },
      { description: "Bahan Baku & Pembelian Stok" },
      { description: "Produksi & Perakitan Harian" },
      { description: "Catatan Penjualan (Multi-Channel)" },
      { description: "Manajemen Pengeluaran & Arus Kas" },
    ],
    gallery: [
      { image: "/img/projects/mini-erp-ecommerce/1.png", caption: "Tangkapan Layar 1" },
      { image: "/img/projects/mini-erp-ecommerce/2.png", caption: "Tangkapan Layar 2" },
      { image: "/img/projects/mini-erp-ecommerce/3.png", caption: "Tangkapan Layar 3" },
      { image: "/img/projects/mini-erp-ecommerce/4.png", caption: "Tangkapan Layar 4" },
    ],
  },
  {
    slug: "bank-sampah",
    category: "Aplikasi Web",
    title: "Bank Sampah Apps",
    detailTitle: "Aplikasi Bank Sampah",
    shortDescription:
      "Platform yang dirancang untuk mempermudah pengelolaan sampah dan memberikan penghargaan bagi gerakan daur ulang masyarakat.",
    coverImage: "/img/highlight-projects/project-6.png",
    githubUrl: "https://github.com/haikal23095/Bank-Sampah",
    task: "Proyek Web",
    serviceStream: "Aplikasi Web",
    duration: "2 Minggu",
    technologies: ["Laravel", "Tailwind CSS", "MySQL"],
    overview: [
      "EcoBank (Sistem Manajemen Bank Sampah) adalah aplikasi web yang dirancang untuk mendigitalisasi pengelolaan bank sampah, menyederhanakan alur daur ulang, dan mendorong partisipasi masyarakat melalui reward saldo digital serta insight berbasis AI.",
    ],
    features: [
      { description: "Manajemen Multi-Peran" },
      { description: "Katalog Sampah & Mesin Keuangan" },
      { description: "Sistem Transaksi" },
    ],
    gallery: [
      { image: "/img/projects/bank-sampah/1.png", caption: "Tangkapan Layar 1" },
      { image: "/img/projects/bank-sampah/2.png", caption: "Tangkapan Layar 2" },
      { image: "/img/projects/bank-sampah/3.png", caption: "Tangkapan Layar 3" },
      { image: "/img/projects/bank-sampah/4.png", caption: "Tangkapan Layar 4" },
    ],
  },
  {
    slug: "sidomojo-village",
    category: "Aplikasi Web",
    title: "Sidomojo Village Website",
    detailTitle: "Website Desa Sidomojo",
    shortDescription:
      "Website informasi desa yang dibangun dengan Laravel dan Tailwind CSS untuk menampilkan layanan, berita, dan informasi publik.",
    coverImage: "/img/highlight-projects/project-7.png",
    task: "Proyek Website Informasi Desa",
    serviceStream: "Aplikasi Web",
    framework: "Laravel + Tailwind CSS",
    technologies: ["Laravel", "Tailwind CSS", "PHP", "MySQL"],
    overview: [
      "Website Desa Sidomojo adalah platform informasi yang dibuat untuk membantu warga dan pengunjung mengakses profil desa, pengumuman publik, layanan, serta informasi penting lainnya dalam satu tempat. Proyek ini dikembangkan menggunakan Laravel dan Tailwind CSS untuk menciptakan tampilan yang bersih, responsif, dan mudah dipelihara.",
    ],
    features: [
      { description: "Profil dan Gambaran Umum Desa" },
      { description: "Berita dan Pengumuman Publik" },
      { description: "Informasi Layanan Desa" },
      { description: "UI Responsif untuk Mobile dan Desktop" },
      { description: "Tata Letak yang Ramah untuk Admin" },
    ],
    gallery: [
      { image: "/img/projects/sidomojo/1.png", caption: "Halaman Depan" },
      { image: "/img/projects/sidomojo/2.png", caption: "Informasi Desa" },
      { image: "/img/projects/sidomojo/3.png", caption: "Halaman Berita atau Pengumuman" },
      { image: "/img/projects/sidomojo/4.png", caption: "Detail Layanan" },
      { image: "/img/projects/sidomojo/5.png", caption: "Layout Responsif" },
      { image: "/img/projects/sidomojo/6.png", caption: "Area Manajemen Konten" },
      { image: "/img/projects/sidomojo/7.png", caption: "Bagian Informasi" },
      { image: "/img/projects/sidomojo/8.png", caption: "Tampilan Akhir" },
    ],
  },
  {
    slug: "risoles-rohman",
    category: "Landing Page & E-Commerce",
    title: "Website Penjualan Risoles Rohman",
    detailTitle: "Website Penjualan Risoles Rohman",
    shortDescription:
      "Website promosi dan pemesanan kuliner yang dibangun dengan HTML, Tailwind CSS, dan JavaScript. Dilengkapi fitur CTA interaktif, integrasi kontak WhatsApp, dan tata letak responsif.",
    coverImage: "/img/highlight-projects/project-8.png",
    task: "Website Promosi & Pemesanan UMKM",
    serviceStream: "Landing Page & E-Commerce Kuliner",
    framework: "HTML5 + Tailwind CSS + JavaScript",
    technologies: ["HTML5", "Tailwind CSS", "JavaScript", "Responsive Design"],
    overview: [
      "Website Penjualan Risoles Rohman adalah platform landing page modern dan interaktif yang dirancang khusus untuk meningkatkan eksposur digital serta konversi penjualan bisnis kuliner UMKM. Dibangun menggunakan HTML5, Tailwind CSS, dan JavaScript murni (Vanilla JS), website ini menyajikan antarmuka yang bersih, estetik, dan berfokus pada kemudahan pengguna dalam memesan aneka varian risoles gurih dan lezat.",
      "Dengan tata letak yang sepenuhnya responsif, website ini memberikan performa optimal di semua ukuran layar — mulai dari ponsel cerdas hingga monitor desktop. Setiap elemen dirancang secara strategis dengan Call-to-Action (CTA) yang mencolok dan alur pemesanan langsung ke kontak WhatsApp, memudahkan calon pembeli melakukan transaksi instan tanpa hambatan teknis.",
    ],
    features: [
      {
        title: "Hero Section Persuasif & CTA Cepat",
        description: "Tampilan visual produk yang memikat dengan tombol ajakan memesan langsung.",
      },
      {
        title: "Katalog Varian Produk",
        description:
          "Menampilkan aneka varian rasa risoles lengkap dengan deskripsi menggugah selera dan harga transparan.",
      },
      {
        title: "Integrasi Kontak WhatsApp Instan",
        description:
          "Menghubungkan pembeli langsung ke penjual dengan format pesan otomatis untuk pemesanan cepat.",
      },
      {
        title: "Tampilan Responsif & Mobile-First",
        description: "Tata letak fleksibel yang nyaman diakses dari berbagai ukuran perangkat.",
      },
      {
        title: "Informasi Lokasi & Kontak Lengkap",
        description: "Memudahkan pelanggan mengetahui jam operasional dan titik pemesanan.",
      },
    ],
    gallery: [
      {
        image: "/img/projects/risoles-rohman/1.png",
        caption: "Halaman Utama (Hero Banner & Call to Action)",
      },
      {
        image: "/img/projects/risoles-rohman/2.png",
        caption: "Katalog Menu & Varian Risoles Pilihan",
      },
      {
        image: "/img/projects/risoles-rohman/3.png",
        caption: "Fitur Promosi, Keunggulan & Ulasan Pelanggan",
      },
      {
        image: "/img/projects/risoles-rohman/4.png",
        caption: "Integrasi Kontak Pemesanan & Footer Informasi",
      },
    ],
  },
];

export const testimonials: Testimonial[] = [
  {
    name: "Eric Hendryanto",
    role: "Pelaku UMKM - Mini ERP",
    quote:
      "Menggabungkan semua kebutuhan jadi 1 tools/website. Pengerjaannya fast respon dan problem solving-nya sangat cepat!",
    rating: 4,
    initials: "EH",
    gradient: "linear-gradient(135deg, #ff8c00, #ff4500)",
  },
  {
    name: "Liyan",
    role: "Mahasiswa - Profil Desa",
    quote:
      "Beranda manfaatnya agar warga desa bisa mengetahui semua informasi tentang desa serta pemberitahuan langsung dari kepala desa.",
    rating: 5,
    initials: "LY",
    gradient: "linear-gradient(135deg, #9400d3, #ff8c00)",
  },
  {
    name: "Laily Tanzil Qirani",
    role: "Mahasiswa - Profil Desa Guluk Manjung",
    quote:
      "Tampilan awal sangat bagus dan langsung menunjukkan profil desa secara informatif kepada pengguna.",
    rating: 5,
    initials: "LT",
    gradient: "linear-gradient(135deg, #00ced1, #9400d3)",
  },
  {
    name: "Sunarsih",
    role: "Mahasiswa - Profil Desa Guluk Manjung",
    quote:
      "Sangat membantu untuk mempermudah akses informasi profil desa serta titik lokasi penting di Google Maps.",
    rating: 5,
    initials: "SN",
    gradient: "linear-gradient(135deg, #ff1493, #00ced1)",
  },
  {
    name: "Khovivahul Adawiyah",
    role: "Mahasiswa - Website Guluk Manjung",
    quote:
      "Memudahkan masyarakat maupun pengunjung luar dalam mengakses dan mengetahui profil lengkap Desa Guluk Manjung.",
    rating: 5,
    initials: "KA",
    gradient: "linear-gradient(135deg, #32cd32, #ff1493)",
  },
  {
    name: "Khuwailid",
    role: "Mahasiswa - Profil Desa Guluk Manjung",
    quote:
      "Fitur peta lokasi interaktif dan informasi kontak yang disediakan sangat akurat dan mempermudah komunikasi.",
    rating: 5,
    initials: "KW",
    gradient: "linear-gradient(135deg, #ff8c00, #32cd32)",
  },
];

export const certifications: Certification[] = [
  {
    issuer: "Google Cloud Certification",
    title: "Generative AI Leader",
    url: "https://www.credly.com/badges/3f36d94e-de53-4582-ba9c-57daaa31e817/public_url",
    image: "/img/certification/sertif-5.jpg",
    highlights: [
      "Understanding the foundations and business value of generative AI.",
      "Identifying practical generative AI use cases across business functions.",
      "Recognizing responsible AI principles, including security, privacy, and fairness.",
      "Understanding how Google Cloud supports generative AI adoption and innovation.",
    ],
  },
  {
    issuer: "Alibaba Cloud Certified Associate Certificate",
    title: "System Operator",
    url: "https://edu.alibabacloud.com/clouder/Certificate/search?type=1&num=IACA06250400206719L",
    image: "/img/certification/sertif-1.png",
    highlights: [
      "Deploying, managing and operating scalable, highly available systems on Alibaba Cloud.",
      "Selecting appropriate services on Alibaba Cloud and knowing how to monitor, debug and troubleshoot those services.",
      "Capable of configuring Alibaba Cloud services like ECS, SLB, OSS, RDS, etc. and knowing how to interact with those services.",
      "Familiar with concepts and related knowledge of Cloud Computing, such as virtualization, storage, networking, and application containerization technologies.",
      "Understanding typical web application architecture, including web servers, app servers, Server Load Balancers and databases.",
    ],
  },
  {
    issuer: "IDCAMP Certificate",
    title: "DevOps Engineer Expert",
    url: "https://drive.google.com/file/d/1lyMlYsgGXClJywj7vkGpD0hiX4-pKfRD/view?usp=sharing",
    image: "/img/certification/sertif-2.jpg",
    highlights: [
      "Understanding DevOps Engineer concepts by learning DevOps culture, practices, and tools.",
      "Studying computer networking, as the foundation for infrastructure.",
      "Mastering Linux operating systems, learning shell scripting, managing systems, and creating containers.",
      "Building applications with CI/CD (Continuous Integration/Continuous Deployment) practices, automated deployment, and testing.",
      "Implementing microservices architecture, Container practices, Container Registry, and Kubernetes.",
    ],
  },
  {
    issuer: "Alibaba Cloud Certified",
    title: "Generative AI Developer",
    url: "https://drive.google.com/file/d/16jv0xgqiYeSoPbBOcLaUf65MtVerYkpi/view?usp=sharing",
    image: "/img/certification/sertif-4.jpg",
    highlights: [
      "Capable of building, testing, and deploying applications in the Cloud Ecosystem.",
      "In-depth understanding of using Alibaba Cloud's computing, storage, and networking services to support application scalability.",
      "Ensuring applications run efficiently by leveraging the security and monitoring features of cloud providers.",
      "Capable of utilizing Alibaba Cloud specific services for data processing and artificial intelligence.",
    ],
  },
];
