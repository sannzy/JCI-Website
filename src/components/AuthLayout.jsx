import Drone from '../assets/images/foto buat masuk dan daftar page.jpg'
import Logo from '../assets/images/Logo JCI.png'

import "../styles/Auth.css"

function AuthLayout({ children }) {
  return (
    <div className="auth-page">
      <div className="auth-image">
        <img src={Drone} alt="Drone" />
      </div>

      <div className="auth-form">
        <img src={Logo} alt="JCI" className='auth-logo' />

        <div className='auth-content'>
          {children}
        </div>
      </div>
    </div>
  )
}

export default AuthLayout