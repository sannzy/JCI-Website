import './App.css'
import { Routes, Route, useLocation } from "react-router-dom"

import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Beranda from './pages/Beranda'
import Cari from './pages/Cari'
import Masuk from './pages/Masuk'
import Daftar from './pages/Daftar'
import LupaKataSandi from './pages/LupaKataSandi'
import BuatKataSandiBaru from './pages/BuatKataSandiBaru'
import Produk from './pages/Produk'
import Forum from './pages/Forum'
import BuatPostinganBaru from './pages/BuatPostinganBaru'
import Toko from './pages/Toko'
import HubungiKami from './pages/HubungiKami'


function App() {
  const location = useLocation();
  const hideNavbarNFooter = [
    "/masuk",
    "/daftar",
    "/lupa-kata-sandi",
    "/buat-kata-sandi-baru",
    "/cari",
    "/buat-postingan-baru"
  ];

  return (
    <>
      {!hideNavbarNFooter.includes(location.pathname) && <Navbar/>}
      
      <Routes>
        <Route path="/" element={<Beranda />} />
        <Route path="/cari" element={<Cari />} />

        <Route path="/masuk" element={<Masuk />} /> 
        <Route path="/daftar" element={<Daftar />} />
        <Route path="/lupa-kata-sandi" element={<LupaKataSandi />} />
        <Route path="/buat-kata-sandi-baru" element={<BuatKataSandiBaru />} />
        
        <Route path="/produk" element={<Produk />} />
        
        <Route path="/forum" element={<Forum />} />
        <Route path="/buat-postingan-baru" element={<BuatPostinganBaru />} />

        <Route path="/toko" element={<Toko />} />
        <Route path="/hubungi-kami" element={<HubungiKami />} />
      </Routes>

      {!hideNavbarNFooter.includes(location.pathname) && <Footer />}
    </>
    
  )
}

export default App
