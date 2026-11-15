import AuthLayout from '../components/AuthLayout'
import { masukSection } from '../data/AuthSection'

import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import ViewIcon from '../assets/icons/View Icon.png'
import HideIcon from '../assets/icons/Hide Icon.png'
import Google from '../assets/images/google-logo.png'

import '../styles/Auth.css'

function Masuk() {
  const [showPassword, setShowPassword] = useState(false)
  const navigate = useNavigate()

  return (
    <AuthLayout>
      <h1>{masukSection.title}</h1>

      <div className='auth-input-group'>
        <label>{masukSection.emailLabel}</label>

        <input type='email' placeholder={masukSection.emailPlaceholder} />
      </div>
      
      <div className='auth-input-group'>
        <label>{masukSection.passwordLabel}</label>

        <div className='password-input'>
          <input type={showPassword ? 'text' : 'password'} placeholder={masukSection.passwordPlaceholder} />
          <button type='button' className='password-toggle' onClick={()=>setShowPassword(!showPassword)}>
            <img src={showPassword ? ViewIcon : HideIcon} alt={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"} />
          </button>
        </div>

        <Link to={masukSection.forgotPasswordUrl} className='forgot-password'>
          {masukSection.forgotPassword}
        </Link>
      </div>

      <button className='auth-button' onClick={()=>navigate("/")}>
        {masukSection.button}
      </button>

      <div className='auth-divider'>
        <span>{masukSection.divider}</span>
      </div>

      <button className='google-button' onClick={()=>navigate("/")}>
        <img src={Google} className='google-icon' alt="Google" />
        {masukSection.google}
      </button>

      <p className='auth-bottom-text'>
        {masukSection.bottomText}{''}
        <Link to={masukSection.bottomUrl}>
          {masukSection.bottomLink}
        </Link>
      </p>
    </AuthLayout>
  )
}

export default Masuk
