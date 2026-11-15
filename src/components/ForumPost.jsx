import { useState } from 'react'

import VerifiedIcon from '../assets/icons/Verified Icon.png'
import ViewIcon from '../assets/icons/View Icon.png'
import LikeIcon from '../assets/icons/Like Icon.png'
import ShareIcon from '../assets/icons/Share Icon.png'
import LikeFilledIcon from '../assets/icons/Like Filled Icon.png'

function ForumPost({ props }) {
    const [liked, setLiked] = useState(false);

    function handleShare() {
        const postUrl = `${window.location.origin}/forum#${props.id}`;
        if(navigator.clipboard) {
            navigator.clipboard.writeText(postUrl);
            alert('Link postingan berhasil disalin!');
        } else {
            alert('Browser tidak mendukung fitur salin link.')
        }
    }

    return (
        <article className='forum-post' id={props.id}>
            <div className='forum-post-avatar'>
                {props.avatar ? (<img src={props.avatar} />) : (<span>{props.username.charAt(0).toUpperCase()}</span>)}
            </div>

            <div className='forum-post-content'>
                <div className='forum-post-user'>
                    <span>{props.username}</span>
                    {props.verified && (<img src={VerifiedIcon}/>)}
                </div>

                <h3>{props.title}</h3>

                <p className='forum-post-description'>{props.description}</p>

                <div className='forum-post-tags'>
                    {props.tags.map((tag, index)=>(<span key={`${tag}-${index}`}>{tag}</span>))}
                </div>

                <div className="forum-post-stats">
                    <div className="forum-post-action">
                        <img src={ViewIcon} />
                        <span>{props.views}</span>
                    </div>

                    <button type="button" className={`forum-post-action ${liked ? "liked" : ""}`} onClick={() => setLiked(!liked)}>
                        <img src={liked? LikeFilledIcon : LikeIcon} />
                        <span>{props.likes + (liked ? 1 : 0)}</span>
                    </button>

                    <button type="button" className="forum-post-action" onClick={handleShare}>
                        <img src={ShareIcon} />
                        <span>{props.shares}</span>
                    </button>
                </div>
            </div>
        </article>
    )
}

export default ForumPost
