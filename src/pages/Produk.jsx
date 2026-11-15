import { useState } from 'react'
import parse from 'html-react-parser'

import { productTypeOptions, allSeriesSection, bestProductsSection, falconSeriesSection, skyVisionSeriesSection, breezeLiteSeriesSection, 
  productsList } from '../data/ProdukSection'
import ProductCard from '../components/ProductCard'
import FilterDropdown from '../components/FilterDropdown'

import '../styles/Produk.css'

function Produk() {
  const [selectedType, setSelectedType] = useState('Best Drone');
  
  let currentSection = bestProductsSection;

  if(selectedType === 'Semua') {
    currentSection = allSeriesSection
  } else if(selectedType === 'Falcon') {
    currentSection = falconSeriesSection
  } else if(selectedType === 'SkyVision') {
    currentSection = skyVisionSeriesSection
  } else if(selectedType === 'BreezeLite') {
    currentSection = breezeLiteSeriesSection
  }

  let filteredProducts = productsList;

  if(selectedType === 'Best Drone') {
    const bestDroneIds = [1, 4, 2, 5, 7]
    filteredProducts = bestDroneIds.map((id)=>productsList.find((item)=>item.id === id)).filter(Boolean)
  } else if(selectedType === 'Semua') {
    filteredProducts = productsList
  } else {
    filteredProducts = productsList.filter((item) => item.type === selectedType)
  }

  return (
    <main className='produk-page'>
      <section className='produk-hero'>
        {parse(currentSection.content)}
        {parse(currentSection.description)}
      </section>

      <section className='produk-catalog'>
        <FilterDropdown label="Tipe Drone" options={productTypeOptions} selectedValue={selectedType} onValueChange={setSelectedType} 
        className="product" />
        <ProductCard productsList={filteredProducts} />
      </section>
    </main>
  )
}

export default Produk
