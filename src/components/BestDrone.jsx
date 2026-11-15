import { bestDroneSection } from '../data/BerandaSection'
import { useNavigate } from 'react-router-dom'

import '../styles/BestDrone.css'
import parse from 'html-react-parser'

function BestDrone() {
  const navigate = useNavigate()

  return (
    <div className='best-drone-container'>
      <img src={bestDroneSection.image} />

      <div className='best-drone-content'>
        {parse(bestDroneSection.title)}
        {parse(bestDroneSection.description)}

        <button onClick={()=>navigate("/produk")}>
            {bestDroneSection.button}
        </button>      
      </div>
    </div>
  )
}

export default BestDrone
