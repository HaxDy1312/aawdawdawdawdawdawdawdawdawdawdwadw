  "use client";
  import { motion } from "framer-motion";
  import Image from "next/image";
  import { Search, ChevronRight } from 'lucide-react';
  import PropertyCard from '@/components/PropertyCard';
  import { siteConfig, properties } from '@/lib/api';
  import { useState, useEffect, useRef } from "react";
  import { Facebook, Instagram, Globe } from 'lucide-react';
  import { Moon, Sun } from 'lucide-react';

  
  export default function Home() {
    const { name, tagline, currencySymbol } = siteConfig;

      const [darkMode, setDarkMode] = useState(false);

const heroImages = [
  "https://rumahibu.my/wp-content/uploads/2025/03/IMG_8937-scaled.jpg",
  "https://rumahibu.my/wp-content/uploads/2025/03/IMG_8981-scaled.jpg",
  "https://rumahibu.my/wp-content/uploads/2025/03/IMG_9135-scaled.jpg",
  "https://rumahibu.my/wp-content/uploads/2025/03/IMG_9102-scaled.jpg",
  "https://rumahibu.my/wp-content/uploads/2025/03/IMG_9158-scaled.jpg",
  "https://rumahibu.my/wp-content/uploads/2025/03/IMG_9184-scaled.jpg",
  "https://rumahibu.my/wp-content/uploads/2025/03/IMG_9205-scaled.jpg",
  "https://rumahibu.my/wp-content/uploads/2025/03/IMG_9474-scaled.jpg",
  "https://rumahibu.my/wp-content/uploads/2025/03/IMG_9565-scaled.jpg",
  "https://rumahibu.my/wp-content/uploads/2025/03/IMG_9538-scaled.jpg",
  "https://rumahibu.my/wp-content/uploads/2025/08/495364213_1093721872574678_8257549109817279730_n.jpg"
];

    const [currentImage, setCurrentImage] = useState(0);
    const [searchLocation, setSearchLocation] = useState("");
    const [filteredProperties, setFilteredProperties] = useState(properties);

    const listingsRef = useRef<HTMLDivElement>(null); // ref untuk scroll

      useEffect(() => {
    if (
      localStorage.theme === 'dark' ||
      (!('theme' in localStorage) &&
        window.matchMedia('(prefers-color-scheme: dark)').matches)
    ) {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);


const toggleDarkMode = () => {
  setDarkMode((prev) => {
    console.log("Toggle Dark Mode:", !prev); // cek klik
    if (!prev) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
    return !prev;
  });
};

    useEffect(() => {
      const interval = setInterval(() => {
        setCurrentImage((prev) => (prev + 1) % heroImages.length);
      }, 4000);

      return () => clearInterval(interval);
    }, []);

    // fungsi search + scroll
    const handleSearch = () => {
      const filtered = properties.filter(prop =>
        prop.location.toLowerCase().includes(searchLocation.toLowerCase())
      );
      setFilteredProperties(filtered);

      // scroll ke daftar properti
      if (listingsRef.current) {
        listingsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
    
    return (
      <motion.div className="min-h-screen bg-gray-50 font-sans"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}

        
      >

              {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
  <Image
    src="/logo.png"
    alt="Rumah Ibu"
    width={160}
    height={40}
    className="object-contain"
  />
</div>
            <div className="hidden md:flex space-x-8">
              <a href="#" className="text-gray-700 hover:text-indigo-600 font-medium">Beranda</a>
              <a href="#listings" className="text-gray-700 hover:text-indigo-600 font-medium">Properti</a>
              <a href="#" className="text-gray-700 hover:text-indigo-600 font-medium">Tentang</a>
              <a href="#" className="text-gray-700 hover:text-indigo-600 font-medium">Kontak</a>
            </div>
            
            <div className="flex items-center space-x-4">
            <button onClick={toggleDarkMode} className="ml-4 p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 transition">
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
             </div>
          </div>
        </div>
      </nav>

        <div className="relative bg-gray-900 h-[500px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src={heroImages[currentImage]} 
              alt="Hero Background" 
              className="w-full h-full object-cover opacity-40"
            />
          </div>
          <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">{tagline}</h1>
            <p className="text-xl text-gray-200 mb-8">
              Jelajahi ribuan properti terbaik dengan desain modern dan lokasi strategis.
            </p>
            
            {/* Search Bar */}
            <div className="bg-white p-2 rounded-full shadow-2xl flex flex-col md:flex-row max-w-3xl mx-auto">
              <div className="flex-1 px-6 py-3 border-b md:border-b-0 md:border-r border-gray-100">
                <input 
                  type="text" 
                  placeholder="Lokasi (cth: Selangor)" 
                  className="w-full outline-none text-gray-700" 
                  value={searchLocation}
                  onChange={(e) => setSearchLocation(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()} // enter key support
                />
              </div>
              <button 
                className="bg-indigo-600 text-white px-8 py-3 rounded-full font-bold hover:bg-indigo-700 transition flex items-center justify-center gap-2"
                onClick={handleSearch}
              >
                <Search size={20} /> Cari
              </button>
            </div>
          </div>
        </div>

        {/* Listings Section */}
        <section ref={listingsRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Properti Terbaru</h2>
              <p className="text-gray-500 mt-2">Pilihan terbaik minggu ini untuk Anda</p>
            </div>
            <a href="#" className="text-indigo-600 font-semibold flex items-center hover:underline">
              Lihat Semua <ChevronRight size={16} />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProperties.map((prop, index) => (
              <motion.div
                key={prop.id}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <PropertyCard property={prop} currencySymbol={currencySymbol} />
              </motion.div>
            ))}
            {filteredProperties.length === 0 && (
              <p className="text-center col-span-3 text-gray-500 mt-4">
                Tidak ada properti ditemukan untuk "{searchLocation}"
              </p>
            )}
          </div>
        </section>
        {/* Footer */}
  <footer className="bg-gray-900 text-gray-200 py-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">

      {/* Logo & Tagline */}
      <div className="space-y-4">
        <Image src="/logo.png" alt="Rumah Ibu" width={160} height={40} className="object-contain" />
        <p className="text-gray-400 text-sm">
          Temukan rumah impian Anda dengan desain modern dan lokasi strategis di Malaysia.
        </p>
      </div>

      {/* Navigasi */}
      <div>
        <h3 className="text-white font-semibold mb-4">Navigasi</h3>
        <ul className="space-y-2 text-gray-400">
          <li><a href="#" className="hover:text-indigo-500 transition">Beranda</a></li>
          <li><a href="#listings" className="hover:text-indigo-500 transition">Properti</a></li>
          <li><a href="#" className="hover:text-indigo-500 transition">Tentang</a></li>
          <li><a href="#" className="hover:text-indigo-500 transition">Kontak</a></li>
        </ul>
      </div>

      {/* Kontak */}
      <div>
        <h3 className="text-white font-semibold mb-4">Kontak</h3>
        <ul className="space-y-2 text-gray-400 text-sm">
          <li>Email: <a href="mailto:rumahibu@gmail.com" className="hover:text-indigo-500 transition">rumahibu@gmail.com</a></li>
          <li>Telepon: <a href="tel:+60123456789" className="hover:text-indigo-500 transition">+60 12-345 6789</a></li>
          <li>Alamat: Jalan Contoh No.123, Kuala Lumpur</li>
        </ul>
      </div>

  {/* Social & Newsletter */}
  <div className="space-y-4">
    <h3 className="text-white font-semibold mb-4">Ikuti Kami</h3>
            <div className="flex space-x-4">
    <a href="#" className="p-2 bg-white rounded-full text-indigo-600 hover:bg-indigo-600 hover:text-white transition">
      <Facebook size={20} />
    </a>
    <a href="#" className="p-2 bg-white rounded-full text-indigo-600 hover:bg-indigo-600 hover:text-white transition">
      <Instagram size={20} />
    </a>
    <a href="#" className="p-2 bg-white rounded-full text-indigo-600 hover:bg-indigo-600 hover:text-white transition">
      <Globe size={20} />
    </a>
  </div>

    {/* Newsletter */}
    <div className="mt-4">
      <h4 className="text-white font-semibold mb-2 text-sm">Daftar Newsletter</h4>
      <div className="flex">
        <input 
          type="email" 
          placeholder="Email Anda" 
          className="w-full px-3 py-2 rounded-l-md outline-none text-black bg-white" 
        />
        <button className="bg-indigo-600 px-4 py-2 rounded-r-md hover:bg-indigo-700 transition font-semibold text-white">
          Daftar
        </button>
      </div>
    </div>
  </div>

    </div>

    {/* Bottom */}
    <div className="mt-12 border-t border-gray-800 pt-6 text-center text-gray-500 text-sm">
      &copy; 2026 {siteConfig.name}. Semua hak cipta dilindungi.
    </div>
  </footer>
      </motion.div>
    );
  }