import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { X } from 'lucide-react'

import { productsList } from '../data/ProdukSection'
import { postsList } from '../data/ForumSection'
import { searchSection } from '../data/CariSection'

import SearchBar from '../components/SearchBar'
import SearchResults from '../components/SearchResults'

import '../styles/Cari.css'

function Cari() {
  const navigate = useNavigate()
  const [search, setSearch] = useState("")
  const savedPosts = JSON.parse(sessionStorage.getItem("jci-forum-posts") || "[]")
  const allPosts = [ ...savedPosts, ...postsList.filter((post) => !savedPosts.some((savedPosts) => savedPosts.id === post.id))]

  function cleanText(value) {
    return String(value || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").toLowerCase().trim()
  }

  const keyword = cleanText(search)
  const filteredProducts = productsList.filter((product) => {
    return (
      cleanText(product.name).includes(keyword) || cleanText(product.description).includes(keyword) || cleanText(product.type).includes(keyword)
    )
  })

  const filteredPosts = allPosts.filter((post) => { 
    const categories = Array.isArray(post.category) ? post.category.join(" ") : post.category
    const tags = Array.isArray(post.tags) ? post.tags.join(" ") : post.tags
    return (
      cleanText(post.title).includes(keyword) || cleanText(post.description).includes(keyword) || cleanText(categories).includes(keyword) ||
      cleanText(tags).includes(keyword)
    )
  })

  function handleClose() {
    navigate(-1)
  }

  return (
    <main className='cari-page'>
      <button type='button' className='search-close-button' onClick={handleClose} aria-label='Tutup pencarian'><X /></button>
      <div className='search-container'>
        <h1>{searchSection.title}</h1>
        <SearchBar value={search} onChange={setSearch} placeholder={searchSection.placeholder} />
        <SearchResults products={filteredProducts} posts={filteredPosts} query={search} section={searchSection} />
      </div>
    </main>
  )
}

export default Cari
