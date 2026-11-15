import { useState } from "react"
import DropdownIcon from '../assets/icons/Icon Dropdown.png'

function FilterDropdown( { label, options, selectedValue, onValueChange, className='' }) {
  const [openFilter, setOpenFilter] = useState(false);

  const selectedOption = options.find((option)=>(typeof option === 'string' ? option : option.value) === selectedValue)

  function handleSelect(value) {
    onValueChange(value)
    setOpenFilter(false)
  }

  return (
    <div className={`${className}-filter`}>
      <button type='button' className={`${className}-filter-button`} onClick={()=>setOpenFilter(!openFilter)} aria-expanded={openFilter}>
        <span>{selectedOption ? typeof selectedOption === 'string' ? selectedOption : selectedOption.label : label}</span>
        <img src={DropdownIcon} className={`${className}-filter-arrow ${openFilter ? 'open' : ''}`} />
      </button>

      {openFilter && (
        <div className={`${className}-filter-dropdown`}>
          {options.map((option) => {
            const value = typeof option === 'string' ? option : option.value
            const text = typeof option === 'string' ? option : option.label

            return (
              <button type="button" key={value} className={`${className}-filter-option ${selectedValue === value ? 'active' : ''}`}
                onClick={() => handleSelect(value)}>
                {text}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default FilterDropdown
