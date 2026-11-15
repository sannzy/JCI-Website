import { NavLink,  useNavigate } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'

import Logo from '../assets/images/Logo JCI.png'
import SearchIcon from '../assets/icons/search icon.png'
import ProfileIcon from '../assets/icons/profile icon.png'
import MenuIcon from '../assets/icons/menu icon.png'

import '../styles/Navbar.css'

function Navbar() {
    const navigate = useNavigate();
    const [openProfile,setOpenProfile] = useState(false);
    const [openMenu,setOpenMenu] = useState(false);
    const profileRef = useRef(null);
    
    useEffect(()=>{
        if(!openProfile) return;

        const handleClickOutside=(event)=>{
            if(profileRef.current && !profileRef.current.contains(event.target)){
                setOpenProfile(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return()=>{
            document.removeEventListener("mousedown", handleClickOutside);
        };
    },[openProfile]);

    return (
        <nav className='navbar'>
            <div className='navbar-left'>
                <div className='navbar-logo'>
                    <img src={Logo} />
                </div>

                <div className='navbar-links'>
                    <NavLink to="/">Beranda</NavLink>
                    <NavLink to="/produk">Produk</NavLink>
                    <NavLink to="/forum">Forum</NavLink>
                    <NavLink to="/toko">Toko</NavLink>
                    <NavLink to="/hubungi-kami">Hubungi Kami</NavLink>
                </div>
            </div>
            
            <div className='navbar-right'>
                <div className='navbar-icons'>
                    <button onClick={()=>navigate("/cari")}>
                        <img src={SearchIcon} />
                    </button>

                    <div className='profile-container' ref={profileRef}>
                        <button onClick={()=>setOpenProfile(!openProfile)}>
                            <img src={ProfileIcon} alt="" />
                        </button>

                        {openProfile && (
                            <div className='profile-dropdown'>
                                <NavLink to="/masuk">Masuk</NavLink>
                                <NavLink to="/daftar">Daftar</NavLink>
                            </div>
                        )}
                    </div>
                    
                    <div className='hamburger-container'>
                        <button className='hamburger' onClick={()=>setOpenMenu(!openMenu)}>
                            <img src={MenuIcon} />
                        </button>

                        {openMenu &&(
                            <div className='menu-dropdown'>
                                <NavLink to="/">Beranda</NavLink>
                                <NavLink to="/produk">Produk</NavLink>
                                <NavLink to="/forum">Forum</NavLink>
                                <NavLink to="/toko">Toko</NavLink>
                                <NavLink to="/hubungi-kami">Hubungi Kami</NavLink>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navbar