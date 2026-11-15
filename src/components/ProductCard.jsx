import { useNavigate } from 'react-router-dom'
import parse from 'html-react-parser'
import '../styles/Produk.css'

function ProductCard(props) {
  const navigate = useNavigate()
  
  return (
    <div className={`product-grid ${props.productsList.length === 5 ? 'best-drone-grid' : ''}`}>
      {
        props.productsList.map((item, index)=>{
          return(
              <div className='product-card' key={index}>
                <img src={item.image} loading="lazy"/>
                {parse(item.name)}
                {parse(item.description)}

                <button type='button' className='buy-button' onClick={()=>navigate("/toko")}>
                  Beli Sekarang
                </button>
              </div>
            )
          })
      }
    </div>
  )
}

export default ProductCard
