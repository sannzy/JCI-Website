import SkyVisionX7 from '../assets/images/SkyVision X7.png'
import SkyVisionLuminaPro from '../assets/images/SkyVision Lumina Pro.png'
import SkyVisionPrime9 from '../assets/images/SkyVision Prime 9.png'
import FalconAeroMax from '../assets/images/Falcon AeroMax.png'
import FalconStratoVision from '../assets/images/Falcon StratoVision.png'
import FalconUltraDive from '../assets/images/Falcon UltraDive.png'
import BreezeLiteUltraS from '../assets/images/BreezeLite Ultra S.png'
import BreezeLiteSnap4K from '../assets/images/BreezeLite Snap 4K.png'
import BreezeLiteMiniX from '../assets/images/BreezeLite Mini X.png'

export const productTypeOptions = [
  { value: 'Semua', label: 'Semua Seri' },
  { value: 'Best Drone', label: 'Produk Unggulan' },
  { value: 'Falcon', label: 'Seri Falcon' },
  { value: 'SkyVision', label: 'Seri SkyVision' },
  { value: 'BreezeLite', label: 'Seri BreezeLite' }
]

export const allSeriesSection = {
    content: `<h2>Semua Seri Drone</h2>`,
    description: `<p>Jelajahi koleksi lengkap drone JCI dari seri Falcon, SkyVision, dan BreezeLite yang dirancang untuk memenuhi berbagai kebutuhan penerbangan.</p>`
}

export const bestProductsSection = {
    content:`<h2>Produk Unggulan Kami</h2>`,
    description:`<p>Kumpulan drone terbaik dari tiap seri dengan kualitas tinggi untuk pengambilan gambar, eksplorasi, dan kebutuhan udara lainnya</p>`
}

export const falconSeriesSection = {
    content:`<h2>Seri Falcon</h2>`,
    description:`<p>Koleksi drone berperforma tinggi yang dirancang untuk kecepatan, stabilitas, dan kontrol maksimal di berbagai kondisi penerbangan</p>`
}

export const skyVisionSeriesSection = {
    content:`<h2>Seri SkyVision</h2>`,
    description:`<p>Koleksi drone sinematik premium dengan kemampuan kamera unggulan untuk menghasilkan gambar yang jernih, stabil, dan detail dari sudut pandang udara</p>`
}

export const breezeLiteSeriesSection = {
    content:`<h2>Seri BreezeLite</h2>`,
    description:`<p>Koleksi drone ringan yang mudah digunakan, cocok untuk perjalanan, aktivitas sehari-hari, dan kebutuhan aerial sederhana namun tetap berkualitas</p>`
}

export const productsList = [
    {
        id:1,
        name:`<h2>SkyVision X7</h2>`,
        type:'SkyVision',
        description:`<p>Drone ringkas dengan video jernih dan stabilitas kuat, cocok untuk kreator yang butuh hasil profesional</p>`,
        image:SkyVisionX7
    },
    {
        id:2,
        name:`<h2>Skyvision Lumina Pro</h2>`,
        type:'SkyVision',
        description:`<p>Drone ringkas dengan video jernih dan stabilitas kuat, cocok untuk kreator yang butuh hasil profesional</p>`,
        image:SkyVisionLuminaPro
    },
    {
        id:3,
        name:`<h2>SkyVision Prime 9</h2>`,
        type:'SkyVision',
        description:`<p>Drone ringan berkamera besar dengan detail tinggi, pas untuk pengguna yang ingin kualitas premium tanpa ribet</p>`,
        image:SkyVisionPrime9
    },
    {
        id:4,
        name:`<h2>Falcon AeroMax</h2>`,
        type:'Falcon',
        description:`<p>Drone profesional dengan kualitas gambar tajam dan stabilitas tinggi, ideal untuk sinematografi dan pemetaan presisi</p>`,
        image:FalconAeroMax
    },
    {
        id:5,
        name:`<h2>Falcon StratoVision</h2>`,
        type:'Falcon',
        description:`<p>Drone multi-kamera yang fleksibel dan stabil, cocok untuk pengambilan gambar detail jarak dekat hingga jauh</p>`,
        image:FalconStratoVision
    },
    {
        id:6,
        name:`<h2>Falcon UltraDive</h2>`,
        type:'Falcon',
        description:`<p>Drone serbaguna dengan kamera sensitif cahaya, pas untuk pemotretan sinematik dan eksplorasi outdoor</p>`,
        image:FalconUltraDive
    },
    {
        id:7,
        name:`<h2>BreezeLite Ultra S</h2>`,
        type:'BreezeLite',
        description:`<p>Drone ringan berkualitas premium dengan rekaman stabil dan tajam, ideal untuk creator mobile</p>`,
        image:BreezeLiteUltraS
    },
    {
        id:8,
        name:`<h2>BreezeLite Snap 4K</h2>`,
        type:'BreezeLite',
        description:`<p>Drone mini yang mampu merekam 4K halus, cocok untuk penggunaan harian dan perjalanan</p>`,
        image:BreezeLiteSnap4K
    },
    {
        id:9,
        name:`<h2>BreezeLite Mini X</h2>`,
        type:'BreezeLite',
        description:`<p>Drone kecil dan mudah digunakan dengan hasil gambar cerah dan stabil, sempurna untuk pemula</p>`,
        image:BreezeLiteMiniX
    }
]