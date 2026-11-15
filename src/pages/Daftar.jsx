import AuthLayout from '../components/AuthLayout'
import { daftarSection } from '../data/AuthSection'

import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import ViewIcon from '../assets/icons/View Icon.png'
import HideIcon from '../assets/icons/Hide Icon.png'
import Google from '../assets/images/google-logo.png'

import '../styles/Auth.css'

function Daftar() {
  const [showPassword, setShowPassword] = useState(false)
  const navigate = useNavigate()

  return (
    <AuthLayout>
      <h1>{daftarSection.title}</h1>

      <div className='auth-input-group'>
        <label>{daftarSection.emailLabel}</label>

        <input type='email' placeholder={daftarSection.emailPlaceholder} />
      </div>

      <div className='auth-input-group'>
        <label>{daftarSection.passwordLabel}</label>

        <div className='password-input'>
          <input type={showPassword ? 'text' : 'password'} placeholder={daftarSection.passwordPlaceholder} />
          <button type='button' className='password-toggle' onClick={()=>setShowPassword(!showPassword)}>
            <img src={showPassword ? ViewIcon : HideIcon} alt={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"} />
          </button>
        </div>
      </div>

      <button className='auth-button' onClick={()=>navigate("/masuk")}>
        {daftarSection.button}
      </button>

      <div className='auth-divider'>
        <span>{daftarSection.divider}</span>
      </div>

      <button className='google-button' onClick={()=>navigate("/")}>
        <img src={Google} className='google-icon' alt="Google" />
        {daftarSection.google}
      </button>

      <p className='auth-bottom-text'>
        {daftarSection.bottomText}{''}
        <Link to={daftarSection.bottomUrl}>
          {daftarSection.bottomLink}
        </Link>
      </p>
    </AuthLayout>
  )
}

export default Daftar
