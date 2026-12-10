import React, { useState } from 'react'
import './Discover.css'
import Searchbar from '../../Components/Searchbar/Searchbar'
import Hero from '../Discover/Hero/Hero'
import Cards from '../../Components/Cards/Cards'
import { Recommended, BestSeller, AllProducts } from './discoverProducts'

const Discover = () => {
  const [appliedFilters, setAppliedFilters] = useState({
    flavors: [],
    maxPrice: 2000,
    minimumRating: 0,
  })

  const filterProducts = (products) =>
    products.filter((product) => {
      const title = product.title.toLowerCase()
      const price = Number(product.price.replace(/[^\d]/g, ''))
      const matchesRating = product.rating >= appliedFilters.minimumRating
      const matchesPrice = price <= appliedFilters.maxPrice
      const matchesFlavor =
        appliedFilters.flavors.length === 0 ||
        appliedFilters.flavors.some((flavor) => {
          if (flavor === 'Chocolate') return /choc|truffle|lava/.test(title)
          if (flavor === 'Berries') return /berry|blueberry|strawberry|currant|raspberry/.test(title)
          if (flavor === 'Fruit Flavors') return /pineapple|banana|mango/.test(title)
          return /donut|pastry/.test(title)
        })

      return matchesRating && matchesPrice && matchesFlavor
    })

  return (
    <main className="discoverPage">
      <Searchbar onApplyFilters={setAppliedFilters} />
      <Hero/>

      <section>
        <div>
          <h1>Recommended</h1>
          <Cards products={filterProducts(Recommended)} />
        </div>
      </section>

      <section>
        <div>
          <h1>Best Seller</h1>
          <Cards products={filterProducts(BestSeller)} />
        </div>
      </section>

      <section>
        <div>
          <h1>All Products</h1>
          <Cards products={filterProducts(AllProducts)} isSlider={false} />
        </div>
      </section>
    </main>
  )
}

export default Discover
