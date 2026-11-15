import { Search } from 'lucide-react'

function SearchBar({ value, onChange, placeholder }) {
    function handleSubmit(event) {
        event.preventDefault()
    }

    return (
        <form className='search-bar' onSubmit={handleSubmit}>
            <input type='text' placeholder={placeholder} value={value} onChange={(event => onChange(event.target.value))} autoComplete='off'/>
            <button type='submit' aria-label='Cari'><Search /></button>
        </form>
    )
}

export default SearchBar
