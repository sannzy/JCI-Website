import '../styles/MarketplaceStore.css'

function MarketplaceStore(props) {
  return (
    <div className='marketplace-store-list'>
        {
            props.marketplaceStoresList.map((item,index)=>{
                return(
                    <div className='marketplace-card' key={index}>
                        <a href={item.link} target='_blank' rel='noopener noreferrer'>
                            <img src={item.marketplace} />
                        </a>
                    </div>
                )
            })
        }
    </div>
  )
}

export default MarketplaceStore
