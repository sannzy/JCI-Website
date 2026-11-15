import { NavLink } from 'react-router-dom'
import { legalLinks, helpLinks, socialMedia } from '../data/FooterSection'

import Logo from '../assets/images/Logo JCI.png'
import '../styles/Footer.css'

function Footer() {
  return (
    <footer className='footer'>
        <div className='footer-content'>
          <div className='footer-section'>
            <h3>Catatan Legal</h3>
            {
              legalLinks.map((item,index)=>{
                return(
                  <NavLink to={item.path} key={index}>
                    {item.title}
                  </NavLink>
                )
              })
            }
          </div>

          <div className='footer-section'>
            <h3>Bantuan</h3>
            {
              helpLinks.map((item,index)=>{
                return(
                  <NavLink to={item.path} key={index}>
                    {item.title}
                  </NavLink>
                )
              })
            }
          </div>

          <div className='footer-section'>
            <h3>Ikuti Kami</h3>
            <div className='footer-socials'>
              {
                socialMedia.map((item,index)=>{
                  return(
                    <a href={item.link} key={index} target='_blank' rel='noopener noreferrer'>
                      <img src={item.icon}/>
                    </a>
                  )
                })
              }
            </div>
          </div>
        </div>

        <div className='footer-bottom'>
          <img src={Logo} />
          <p>© 2025 JCI</p>
        </div>
    </footer>
  )
}

export default Footer
