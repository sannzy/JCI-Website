import JCIProfile from '../assets/images/Logo JCI.png'
import KarinaProfile from '../assets/images/profil user karina_supernova.jpg'
import WinterProfile from '../assets/images/profil user winter_minjeong.jpg'
import JennieProfile from '../assets/images/profil user jennie_capybara.jpg'
import RosieProfile from '../assets/images/profil user rosie_posie.jpg'

export const forumCategories = [
  { value: 'Semua', label: 'Semua' },
  { value: 'Drone', label: 'Drone' },
  { value: 'Kamera', label: 'Kamera' },
  { value: 'Software', label: 'Software' },
  { value: 'Troubleshooting', label: 'Troubleshooting' },
  { value: 'Teknologi Penerbangan', label: 'Teknologi Penerbangan' }
]

export const forumSuccessPopup = {
    title:'BERHASIL!',
    message:'Postingan Anda telah berhasil dipublikasikan dan kini dapat dilihat oleh pengguna lainnya.',
    buttonText:'Lihat'
}

export const postsList = [
    {
        id:1,
        username:'jci_official',
        avatar:JCIProfile,
        verified:true,
        title:'Mengemudikan Masa Depan Pencitraan Udara',
        description:'JCI terus menetapkan standar global dalam inovasi drone dan teknologi kamera yang mendefinisikan ulang cara dunia melihat dari udara',
        category:'Teknologi Penerbangan',
        tags:['Teknologi Penerbangan'],
        views:1100,
        likes:950,
        shares:550
    },
    {
        id:2,
        username:'karina_supernova',
        avatar:KarinaProfile,
        verified:true,
        title:'Drone Tidak Mau Take-Off? Penyebab & Solusi Umum',
        description:'Diskusi mengenai alasan drone gagal lepas landas—baterai, kompas, GPS, hingga batasan area terbang—beserta solusinya',
        category:'Troubleshooting',
        tags:['Troubleshooting', 'Beginner'],
        views:750,
        likes:630,
        shares:330
    },
    {
        id:3,
        username:'winter_minjeong',
        avatar:WinterProfile,
        verified:true,
        title:'Teknologi Kamera Unggul',
        description:'JCI terus mendorong batasan teknologi lama pencitraan udara',
        category: ['Kamera', 'Software'],
        tags:['Kamera', 'Software'],
        views:620,
        likes:470,
        shares:210
    },
    {
        id:4,
        username:'jennie_capybara',
        avatar:JennieProfile,
        verified:true,
        title:'SkyVision X7',
        description:'SkyVision X7 dikenal sebagai drone flagship JCI yang digunakan oleh sineas, dokumentaris, hingga tim penyelamat di lapangan',
        category:'Drone',
        tags:['Drone', 'SkyVision'],
        views:530,
        likes:410,
        shares:190
    },
    {
        id:5,
        username:'rosie_posie',
        avatar:RosieProfile,
        verified:true,
        title:'Cara Update Firmware Drone dengan Aman',
        description:'Tutorial update firmware tanpa risiko error, termasuk pengecekan versi, backup, dan verifikasi',
        category:'Software',
        tags:['Software', 'Update'],
        views:465,
        likes:385,
        shares:285
    },
    {
        id:6,
        username:'jci_official',
        avatar:JCIProfile,
        verified:true,
        title:'SkyVision X7 : Standar Emas Drone dalam Sinematografi',
        description:'Dipercaya secara global untuk dokumenter, dokumentasi olahraga, dan misi pencarian dan penyelamatan dengan teknologi tak tertandingi',
        category:'Drone',
        tags:['Drone', 'SkyVision X7'],
        views:1100,
        likes:950,
        shares:550
    },
    {
        id:7,
        username:'karina_supernova',
        avatar:KarinaProfile,
        verified:true,
        title:'Perbandingan SkyVision X7 vs AeroLite S3: Mana yang Lebih Cocok?',
        description:'Perbedaan performa, stabilitas terbang, kualitas kamera, dan daya tahan baterai antara SkyVision X7 dan AeroLite S3',
        category:'Drone',
        tags:['SkyVision X7', 'AeroLite', 'Drone'],
        views:750,
        likes:630,
        shares:300
    },
    {
        id:8,
        username:'jennie_capybara',
        avatar:JennieProfile,
        verified:true,
        title:'Tips Stabilkan Footage Saat Terbang di Angin Kencang',
        description:'Trik menjaga rekaman tetap halus saat kondisi angin tidak stabil—mulai dari pengaturan gimbal hingga mode penerbangan terbaik',
        category:'Drone',
        tags:['Drone', 'Tips', 'Videografi'],
        views:620,
        likes:470,
        shares:210
    },
    {
        id:9,
        username:'jci_official',
        avatar:JCIProfile,
        verified:true,
        title:'Perbedaan Sensor Kamera JCI Generasi Terbaru',
        description:'Peningkatan sensor terbaru JCI: sensitivitas cahaya, stabilisasi digital, dan ketajaman detail',
        category:'Kamera',
        tags:['Kamera', 'Inovasi', 'Sensor-tech'],
        views:1100,
        likes:950,
        shares:550
    },
    {
        id:10,
        username:'rosie_posie',
        avatar:RosieProfile,
        verified:true,
        title:'Rekomendasi Setting Kamera untuk Video 4K di Drone JCI',
        description:'Tutorial dan rekomendasi setting yang menghasilkan video 4K paling tajam di SkyVision X7, mulai dari shutter hingga warna',
        category:'Kamera',
        tags:['Kamera', 'Videografi', '4K'],
        views:750,
        likes:630,
        shares:300
    },
    {
        id:11,
        username:'winter_minjeong',
        avatar:WinterProfile,
        verified:true,
        title:'Cara Memaksimalkan Precision Camera System di Mode Manual',
        description:'Cara menggunakan mode manual untuk memaksimalkan dynamic range dan fokus kamera presisi JCI',
        category:'Kamera',
        tags:['Kamera', 'Mode Manual', 'Kamera Presisi'],
        views:620,
        likes:470,
        shares:210
    },
    {
        id:12,
        username:'jci_official',
        avatar:JCIProfile,
        verified:true,
        title:'Workflow Editing Menggunakan JCI Flight Studio',
        description:'Workflow editing video udara dengan software Flight Studio, mulai import, stabilisasi, hingga color grading',
        category:'Software',
        tags:['Software', 'Editing', 'Flight-studio'],
        views:1100,
        likes:950,
        shares:550
    },
    {
        id:13,
        username:'jennie_capybara',
        avatar:JennieProfile,
        verified:true,
        title:'Integrasi Drone ke Software Pemetaan – Step by Step',
        description:'Cara menghubungkan drone JCI ke aplikasi pemetaan profesional, termasuk format file dan output geospasial',
        category:'Software',
        tags:['Software', 'Integrasi', 'Mapping'],
        views:750,
        likes:630,
        shares:300
    },
    {
        id:14,
        username:'jci_official',
        avatar:JCIProfile,
        verified:true,
        title:'Cara Mengatasi Sinyal yang Sering Putus di Area Padat',
        description:'Tips mengatasi interferensi sinyal di area perkotaan dengan banyak router dan tower BTS',
        category:'Troubleshooting',
        tags:['Troubleshooting', 'Signal'],
        views:1100,
        likes:950,
        shares:550
    },
    {
        id:15,
        username:'winter_minjeong',
        avatar:WinterProfile,
        verified:true,
        title:'Gimbal Bergetar? Cara Kalibrasi yang Benar',
        description:'Cara mengatasi gimbal shaky atau tidak stabil melalui metode kalibrasi manual dan otomatis',
        category:'Troubleshooting',
        tags:['Troubleshooting', 'Kalibrasi'],
        views:620,
        likes:470,
        shares:210
    },
    {
        id:16,
        username:'jci_official',
        avatar:JCIProfile,
        verified:true,
        title:'Perkembangan Sistem Navigasi LIDAR di Industri Drone',
        description:'LIDAR meningkatkan akurasi ketinggian, pemetaan, dan navigasi dalam kondisi minim cahaya',
        category:'Teknologi Penerbangan',
        tags:['Teknologi Penerbangan', 'LIDAR', 'Mapping'],
        views:1100,
        likes:950,
        shares:550
    },
    {
        id:17,
        username:'karina_supernova',
        avatar:KarinaProfile,
        verified:true,
        title:'Cara Kerja Autonomous Flight Intelligence pada Drone JCI',
        description:'AI navigasi otomatis JCI: obstacle detection, path learning, dan pengambilan keputusan real-time',
        category:'Teknologi Penerbangan',
        tags:['Teknologi Penerbangan', 'Autonomous', 'AI'],
        views:750,
        likes:630,
        shares:300
    },
    {
        id:18,
        username:'rosie_posie',
        avatar:RosieProfile,
        verified:true,
        title:'Bagaimana AI Mengoptimalkan Jalur Penerbangan Drone?',
        description:'Algoritma adaptif yang memilih jalur paling efisien berdasarkan kondisi angin, rintangan, dan tujuan',
        category:'Teknologi Penerbangan',
        tags:['Teknologi Penerbangan', 'AI', 'Optimasi'],
        views:620,
        likes:470,
        shares:210
    },
]


export const createForumPostSection = {
  title:'Buat Postingan Baru',
  fields: {
    titleLabel:'Judul Postingan',
    titlePlaceholder:'Masukkan judul postingan',
    descriptionLabel:'Deskripsi Postingan',
    descriptionPlaceholder:'Tuliskan isi postingan Anda di sini',
    categoryLabel:'Kategori',
    categoryPlaceholder:'Pilih kategori',
  },
  tags: {

  },
  buttons: {
    cancel: 'Batal',
    submit: 'Posting Sekarang'
  }
}
