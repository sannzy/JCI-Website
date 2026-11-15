import '../styles/BidangKeahlian.css'
import parse from 'html-react-parser'

function BidangKeahlian(props) {
  return (
    <div className='list-bidang-keahlian'>
      {
        props.expertiseList.map((item,index)=>{
          return(
            <div className='skill-card' key={index}>
              <img src={item.icon} />
              {parse(item.content)}
            </div>
          )
        })      
      }
    </div>
  )
}

export default BidangKeahlian
