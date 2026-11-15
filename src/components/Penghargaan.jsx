import '../styles/Penghargaan.css'
import parse from 'html-react-parser'

function Penghargaan(props) {
  return (
    <div className='list-penghargaan'>
      {
        props.achievementsList.map((item,index)=>{
          return(
            <div className='award-card' key={index}>
              <img src={item.icon} />
              {parse(item.content)}
            </div>
          )
        })
      }
    </div>
  )
}

export default Penghargaan
