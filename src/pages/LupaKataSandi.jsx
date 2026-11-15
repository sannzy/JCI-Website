import AuthLayout from '../components/AuthLayout'
import { lupaKataSandiSection } from '../data/AuthSection'

import { Link, useNavigate } from 'react-router-dom'

import '../styles/Auth.css'

function LupaKataSandi() {
    const navigate = useNavigate()

    return (
        <AuthLayout>
            <h1>{lupaKataSandiSection.title}</h1>

            <p className='auth-description'>
                {lupaKataSandiSection.description}
            </p>

            <div className='auth-input-group'>
                <label>{lupaKataSandiSection.emailLabel}</label>

                <input type='email' placeholder={lupaKataSandiSection.emailPlaceholder} />
            </div>
            
            <button className='auth-button' onClick={()=>navigate("/buat-kata-sandi-baru")}>
                {lupaKataSandiSection.button}
            </button>

            <p className='auth-bottom-text'>
                {lupaKataSandiSection.bottomText}{''}
                <Link to={lupaKataSandiSection.bottomUrl}>
                    {lupaKataSandiSection.bottomLink}
                </Link>
            </p>
        </AuthLayout>
    )
}

export default LupaKataSandi
