import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import ForumPost from '../components/ForumPost'
import { forumCategories, postsList } from '../data/ForumSection'
import FilterDropdown from '../components/FilterDropdown'
import AddIcon from '../assets/icons/add icon.png'

import '../styles/Forum.css'

function Forum() {
  const navigate = useNavigate()

  const [posts] = useState(() => {
    const savedPosts = sessionStorage.getItem('jci-forum-posts')

    if (savedPosts) {
      try {
        return [...JSON.parse(savedPosts), ...postsList]
      } catch {
        return postsList
      }
    }

    return postsList
  })

  const [selectedCategory, setSelectedCategory] = useState('Semua')

  const filteredPosts = selectedCategory === 'Semua' ? posts : posts.filter((post) => Array.isArray(post.category)
    ? post.category.includes(selectedCategory) : post.category === selectedCategory)

  return (
    <main className="forum-page">
      <section className="forum-hero">
        <h1>Forum JCI</h1>
        <p>Tempat berbagi informasi, pengalaman, dan berdiskusi seputar drone serta teknologi penerbangan.</p>
      </section>

      <section className="forum-container">
        <div className="forum-toolbar">
          <FilterDropdown label="Kategori" options={forumCategories} selectedValue={selectedCategory} onValueChange={setSelectedCategory}
            className="forum"/>

          <button type="button" className="forum-create-button" onClick={() => navigate('/buat-postingan-baru')}>
            <img src={AddIcon} className='forum-add-icon' />
            <span className='add-posting-text'>Tambahkan Posting</span>
          </button>
        </div>

        <div className="forum-post-list">
          {filteredPosts.length > 0 ? (filteredPosts.map((post) => (
            <ForumPost key={post.id} props={post} />))) : (
              <div className="forum-empty">
                <h3>Belum ada postingan</h3>
                <p>Belum ada postingan untuk kategori ini. Coba pilih kategori lain atau buat postingan baru.</p>
              </div>
          )}
        </div>
      </section>
    </main>
  )
}

export default Forum
