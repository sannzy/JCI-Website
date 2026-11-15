import { useState } from "react"
import { forumCategories, createForumPostSection } from "../data/ForumSection"
import FilterDropdown from "./FilterDropdown"

import JCILogo from '../assets/images/Logo JCI.png'

function CreateNewForumPost({ onCreatePost, onCancel }) {
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [category, setCategory] = useState("")
    const [selectedTags, setSelectedTags] = useState([])

    const section = createForumPostSection

    const availableTags = ["SkyVision X7", "Sinematografi", "Software"]

    function handleTagClick(tag) {
        setSelectedTags((prevTags) => prevTags.includes(tag) ? prevTags.filter((item) => item !== tag) : [...prevTags, tag])
    }

    function handleSubmit(event) {
        event.preventDefault()

        const newPost = {
            title: title.trim(),
            description: description.trim(),
            category,
            tags: selectedTags
        }
        onCreatePost(newPost)
    }

    return (
        <div className="create-forum-overlay">
            <div className="create-forum-form">
                <h2 id="create-forum-title">{section.title}</h2>

                <form onSubmit={handleSubmit}>
                    <div className="create-forum-field">
                        <label htmlFor="forum-title">{section.fields.titleLabel}</label>

                        <input id="forum-title" type="text" placeholder={section.fields.titlePlaceholder} value={title}
                        onChange={(event) => setTitle(event.target.value)} maxLength={120} required/>
                    </div>

                    <div className="create-forum-field">
                        <label htmlFor="forum-description">{section.fields.descriptionLabel}</label>

                        <textarea id="forum-description" placeholder={section.fields.descriptionPlaceholder} value={description}
                        onChange={(event) => setDescription(event.target.value)} rows={5} maxLength={2000} required/>
                    </div>

                    <div className="create-forum-field">
                        <label>{section.fields.categoryLabel}</label>

                        <div className="create-forum-category-wrapper">
                            {!category && (
                                <span className="create-forum-category-placeholder">
                                    {section.fields.categoryPlaceholder}
                                </span>
                            )}

                            <FilterDropdown options={forumCategories.filter((item) => item.value !== "Semua")} selectedValue={category} 
                            onValueChange={setCategory} className="create-forum-category"/>
                        </div>
                    </div>

                    <div className="create-forum-tags">
                        <label>Tags</label>

                        <div className="create-forum-tag-list">
                            {availableTags.map((tag) => (
                                <button key={tag} type="button" className={`create-forum-tag ${selectedTags.includes(tag) ? "active" : ""}`}
                                onClick={() => handleTagClick(tag)}>
                                    {tag}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="create-forum-actions">
                        <button type="submit"className="create-forum-submit">
                            {section.buttons.submit}
                        </button>

                        <button type="button" className="create-forum-cancel" onClick={onCancel}>
                            {section.buttons.cancel}
                        </button>
                    </div>
                </form>
            </div>

            <div className="create-forum-logo">
                <img src={JCILogo} />
            </div>

        </div>
    )
}

export default CreateNewForumPost