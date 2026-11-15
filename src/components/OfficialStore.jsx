import '../styles/OfficialStore.css'

function OfficialStore(props) {
  return (
    <div className='official-store-list'>
        {
            props.officialStoresList.map((item,index)=>{
                return(
                    <div className='apps' key={index}>
                        <a href={item.link} target='_blank' rel='noopener noreferrer'>
                            <img src={item.apps} />
                        </a>
                    </div>  
                )
            })
        }
    </div>
  )
}

export default OfficialStore
