import AuthLayout from '../components/AuthLayout'
import { buatKataSandiBaruSection } from '../data/AuthSection'

import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import ViewIcon from '../assets/icons/View Icon.png'
import HideIcon from '../assets/icons/Hide Icon.png'

import '../styles/Auth.css'

function BuatKataSandiBaru() {
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const navigate = useNavigate()
    
    return (
        <AuthLayout>
            <h1>{buatKataSandiBaruSection.title}</h1>
            
            <p className='auth-description'>
                {buatKataSandiBaruSection.description}
            </p>

            <div className='auth-input-group'>
                <label>{buatKataSandiBaruSection.newPasswordLabel}</label>
        
                <div className='password-input'>
                    <input type={showPassword ? 'text' : 'password'} placeholder={buatKataSandiBaruSection.newPasswordPlaceholder} />
                    <button type='button' className='password-toggle' onClick={()=>setShowPassword(!showPassword)}>
                        <img src={showPassword ? ViewIcon : HideIcon} alt={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"} />
                    </button>
                </div>
            </div>

            <div className='auth-input-group'>
                <label>{buatKataSandiBaruSection.confirmPasswordLabel}</label>
        
                <div className='password-input'>
                    <input type={showConfirmPassword ? 'text' : 'password'} placeholder={buatKataSandiBaruSection.confirmPasswordPlaceholder} />
                    <button type='button' className='password-toggle' onClick={()=>setShowConfirmPassword(!showConfirmPassword)}>
                        <img src={showConfirmPassword ? ViewIcon : HideIcon} alt={showConfirmPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"} />
                    </button>
                </div>
            </div>

            <button className='auth-button' onClick={()=>navigate("/masuk")}>
                {buatKataSandiBaruSection.button}
            </button>
            
            <p className='auth-bottom-text'>
                {buatKataSandiBaruSection.bottomText}{''}
                <Link to={buatKataSandiBaruSection.bottomUrl}>
                    {buatKataSandiBaruSection.bottomLink}
                </Link>
            </p>
        </AuthLayout>
    )
}

export default BuatKataSandiBaru