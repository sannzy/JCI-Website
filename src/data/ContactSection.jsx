import PhoneIcon from '../assets/icons/phone icon.png'
import EmailIcon from '../assets/icons/email icon.png'
import LocationIcon from '../assets/icons/location icon.png'

export const contactSection = {
    title:'Hubungi Kami',
    subtitle:'Ada pertanyaan atau komentar? Silakan kirim pesan kepada kami!',
    infoTitle:'Informasi Kontak',
    infoDescription:'Katakan sesuatu untuk memulai obrolan langsung!',
    contacts: [
        {
            icon:PhoneIcon,
            text:'+62 813 3891 8821',
            type:'telp'
        },
        {
            icon:EmailIcon,
            text:'jci@gmail.com',
            type:'email'
        },
        {
            icon:LocationIcon,
            text:'Jalan Armageddon, MY World',
            type:'location'
        }
    ],
    form:{
        nameLabel:'Nama',
        namePlaceHolder:'Masukkan nama Anda',
        emailLabel:'Email',
        emailPlaceHolder:'Masukkan email Anda',
        phoneLabel:'No Telepon',
        phonePlaceHolder:'Masukkan nomor telepon Anda',
        messageLabel:'Pesan',
        messagePlaceHolder:'Masukkan pesan Anda',
        agreement:'Saya menyetujui Syarat & Kententuan JCI terkait pengelolaan data pengguna',
        button:'Kirim'
    }
}

export const contactSuccessPopup = {
    title:'BERHASIL!',
    message:'Pesan Anda berhasil dikirim. Kami akan segera meninjau dan menghubungi Anda sesegera mungkin.',
    buttonText:'Kembali'
}