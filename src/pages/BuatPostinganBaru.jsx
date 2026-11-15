import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import CreateNewForumPost from '../components/CreateNewForumPost'
import SuccessPopup from '../components/SuccessPopup'
import { forumSuccessPopup } from '../data/ForumSection'

import '../styles/Forum.css'
import '../styles/BuatPostinganBaru.css'

function BuatPostinganBaru() {
  const navigate = useNavigate()
  const [showSuccess, setShowSuccess] = useState(false)

  function handleCreatePost(postData) {
    const newPost = {
      id: Date.now(),
      username: 'pengguna_jci',
      avatar: null,
      verified: false,
      title: postData.title,
      description: postData.description,
      category: postData.category,
      tags: postData.tags,
      views: 0,
      likes: 0,
      shares: 0
    }

    const savedPosts = JSON.parse(sessionStorage.getItem('jci-forum-posts') || '[]')
    sessionStorage.setItem('jci-forum-posts', JSON.stringify([newPost, ...savedPosts]))
    setShowSuccess(true)
  }

  function handleClosePopup() {
    setShowSuccess(false)
    navigate('/forum')
  }

  return (
    <>
      <main className="buat-post-baru-page">
        <CreateNewForumPost onCreatePost={handleCreatePost} onCancel={() => navigate('/forum')}/>
      </main>

      {showSuccess && (<SuccessPopup {...forumSuccessPopup} onClose={handleClosePopup}/>)}
    </>
  )
}

export default BuatPostinganBaru
