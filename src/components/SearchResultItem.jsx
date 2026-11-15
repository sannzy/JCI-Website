import { useNavigate } from "react-router-dom"

function SearchResultItem({ item, type }) {
    const navigate = useNavigate()
    const isProduct = type === "product"

    function handleClick() {
        if(isProduct) {
            navigate("/produk")
        } else {
            navigate(`/forum#${item.id}`)
        }
    }

    function getText(value) {
        return String(value || "").replace(/<[^>]*>/g, "").trim()
    }

    const title = isProduct ? getText(item.name) : item.title
    const description = isProduct ? getText(item.description) : item.description

    return (
        <button type='button' className='search-result-item' onClick={handleClick}>
            <div className='search-result-image'>
                {isProduct && item.image ? (<img src={item.image} /> ) : (<span>{isProduct ? 'JCI' : 'J'}</span>)}
            </div>

            <div className='search-result-content'>
                <h3>{title}</h3>
                <p>{description}</p>
                <span className='search-result-category'>
                    {isProduct ? item.type : Array.isArray(item.category) ? item.category.join(", ") : item.category}
                </span>
            </div>

            <span className='search-result-arrow'>→</span>
        </button>
    )
}

export default SearchResultItem
