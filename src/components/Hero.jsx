import { heroSection } from '../data/BerandaSection'
import { useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'

import '../styles/Hero.css'
import parse from 'html-react-parser'

function Hero() {
    const navigate = useNavigate();
    const [banner,setBanner]=useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
            setBanner((prev) => (
                prev === 3 ? 1 : prev + 1
            ));
        },2500);
        return () => clearInterval(interval);
    },[]);

    const heroImage = banner === 1 ? heroSection.hero1 : banner === 2 ? heroSection.hero2 : heroSection.hero3;

    return (
            <section className='hero'>
            <div className='hero-content'>
                {parse(heroSection.title)}
                {parse(heroSection.description)}

                <button onClick={()=>navigate("/produk")}>
                    {heroSection.button}
                </button>
            </div>

            <div className={`drone-image banner${banner}`}>
                <div className='hero-circle'></div>
                <img src={heroImage[0]} className='img drone-1' />
                <img src={heroImage[1]} className='img drone-2' />
                <img src={heroImage[2]} className='img drone-3' />
            </div>
        </section>
    )
}

export default Hero
