import { officialStoresSection, marketplaceStoresSection, marketplaceStoresList, officialStoresList } from '../data/TokoSection'
import OfficialStore from '../components/OfficialStore'
import MarketplaceStore from '../components/MarketplaceStore'

import parse from 'html-react-parser'
import '../styles/Toko.css'

function Toko() {
  return (
    <>
      <section id='official-store'>
        <div className='toko-content'>
          {parse(officialStoresSection.title)}
          {parse(officialStoresSection.description)}
          <OfficialStore officialStoresList={officialStoresList} />
        </div>
      </section>

      <section id='marketplace-store'>
        <div className='toko-content'>
          {parse(marketplaceStoresSection.title)}
          {parse(marketplaceStoresSection.description)}
          <MarketplaceStore marketplaceStoresList={marketplaceStoresList} />
        </div>
      </section>
    </>
  )
}

export default Toko
