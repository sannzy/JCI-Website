import { heroSection, bestDroneSection, achievementsSection, expertiseSection, achievementsList, expertiseList } from '../data/BerandaSection'
import Hero from '../components/Hero'
import BestDrone from '../components/BestDrone'
import Penghargaan from '../components/Penghargaan'
import BidangKeahlian from '../components/BidangKeahlian'

import parse from 'html-react-parser'
import '../styles/Beranda.css'

function Beranda() {
  return (
    <>
      <section id='hero'>
        <Hero heroSection={heroSection} />
      </section>

      <div className='wrapper'>
        <section id='best-drone'>
          <BestDrone bestDroneSection={bestDroneSection} />
        </section>
        
        <section id='penghargaan'>
          {parse(achievementsSection.content)}

          <div className='card-container'>
            <Penghargaan achievementsList={achievementsList} />
          </div>
        </section>

        <section id='bidang-keahlian'>
          {parse(expertiseSection.content)}

          <div className='card-container'>
            <BidangKeahlian expertiseList={expertiseList} />
          </div>
        </section>
      </div>
    </>
  )
}

export default Beranda
