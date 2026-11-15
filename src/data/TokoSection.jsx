import AppStore from '../assets/images/app store.png'
import GooglePlay from '../assets/images/google play.png'

import Shopee from '../assets/images/shopee logo.png'
import Tokopedia from '../assets/images/tokopedia logo.png'
import Amazon from '../assets/images/amazon logo.jpg'

export const officialStoresSection = {
    title:`<h2>Beli Produk Kami dari Aplikasi Resmi JCI</h2>`,
    description:`<p>Nikmati pengalaman terbaik, promo eksklusif, dan update produk langsung melalui aplikasi resmi</p>`
}

export const marketplaceStoresSection = {
    title:`<h2>Tersedia di Platform E-Commerce Terpercaya</h2>`,
    description:`<p>Kamu juga bisa membeli melalui toko resmi JCI di marketplace favoritmu</p>`
}

export const officialStoresList = [
    {
        apps:AppStore,
        link:'https://www.apple.com/app-store/'
    },
    {
        apps:GooglePlay,
        link:'https://play.google.com/store/'
    }
]

export const marketplaceStoresList = [
    {
        marketplace:Shopee,
        link:'https://shopee.co.id'
    },
    {
        marketplace:Tokopedia,
        link:'https://tokopedia.com'
    },
    {
        marketplace:Amazon,
        link:'https://amazon.com'
    }
]