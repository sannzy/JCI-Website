import { SearchX } from 'lucide-react'
import SearchResultItem from './SearchResultItem'

function SearchResults({ products, posts, query, section }) {
    const hasResults = products.length > 0 || posts.length > 0

    if(!query.trim()) {
        return null
    }

    if(!hasResults) {
        return (
            <div className='search-empty'>
                <SearchX /> 
                <h2>{section.emptyTitle}</h2>
                <p>{section.emptyDescription}</p>
            </div>
        )
    }

    return (
        <div className='search-results'>
            {products.length > 0 && (
                <section className='search-result-section'>
                    <h2>{section.productTitle}</h2>
                    <div className='search-result-list'>
                        {products.map((product) => (<SearchResultItem key={product.id} item={product} type={'product'} />))}
                    </div>
                </section>
            )}

            {posts.length  > 0 && (
                <section className='search-result-section'>
                    <h2>{section.forumTitle}</h2>
                    <div className='search-result-list'>
                        {posts.map((post) => (<SearchResultItem key={post.id} item={post} type={'forum'} />))}
                    </div>
                </section>
            )}
        </div>
    )
}

export default SearchResults
