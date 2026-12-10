import { useState } from 'react'
import './Searchbar.css'

const Searchbar = ({ onApplyFilters }) => {
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [selectedFlavors, setSelectedFlavors] = useState([])
  const [maxPrice, setMaxPrice] = useState(2000)
  const [minimumRating, setMinimumRating] = useState(0)

  const flavors = [
    { name: 'Chocolate', count: 12 },
    { name: 'Berries', count: 8 },
    { name: 'Fruit Flavors', count: 5 },
    { name: 'Donuts & Pastries', count: 10 },
  ]

  const toggleFlavor = (flavor) => {
    setSelectedFlavors((currentFlavors) =>
      currentFlavors.includes(flavor)
        ? currentFlavors.filter((item) => item !== flavor)
        : [...currentFlavors, flavor]
    )
  }

  const applyFilters = () => {
    onApplyFilters({
      flavors: selectedFlavors,
      maxPrice: Number(maxPrice),
      minimumRating: Number(minimumRating),
    })
    setIsFilterOpen(false)
  }

  return (
    <div className="searchToolbar">
      <label className="searchField">
        <i className="ri-crosshair-2-fill" aria-hidden="true"></i>
        <span className="srOnly">Location</span>
        <select defaultValue="san-francisco" aria-label="Location">
          <option value="san-francisco">San Francisco, California</option>
          <option value="new-york">New York, New York</option>
          <option value="los-angeles">Los Angeles, California</option>
        </select>
      </label>

      <label className="searchField">
        <i className="ri-discount-percent-fill" aria-hidden="true"></i>
        <span className="srOnly">Best deals</span>
        <select defaultValue="popular" aria-label="Best deals">
          <option value="popular">Best deals</option>
          <option value="highest-discount">Highest discount</option>
          <option value="newest">Newest deals</option>
        </select>
      </label>

      <label className="searchField searchFieldWide">
        <i className="ri-search-line" aria-hidden="true"></i>
        <span className="srOnly">Search</span>
        <select defaultValue="all" aria-label="Search category">
          <option value="all">Search all desserts</option>
          <option value="cakes">Cakes</option>
          <option value="chocolate">Chocolate</option>
          <option value="pastries">Pastries</option>
        </select>
      </label>

      <div className="filterControl">
        <button
          type="button"
          className="filterButton"
          aria-expanded={isFilterOpen}
          aria-controls="filterOptions"
          onClick={() => setIsFilterOpen((isOpen) => !isOpen)}
        >
          <i className="ri-filter-3-fill" aria-hidden="true"></i>
          <span>Filter</span>
        </button>

        {isFilterOpen && (
          <div className="filterDropdown" id="filterOptions">
            <fieldset className="flavorFilters">
              <legend>Flavors &amp; Categories</legend>
              {flavors.map(({ name, count }) => (
                <label
                  className="checkboxLabel"
                  htmlFor={`flavor-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                  key={name}
                >
                  <input
                    id={`flavor-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                    type="checkbox"
                    checked={selectedFlavors.includes(name)}
                    onChange={() => toggleFlavor(name)}
                  />
                  <span className="customCheckbox" aria-hidden="true"></span>
                  <span className="labelText">{name}</span>
                  <span className="itemCount">({count})</span>
                </label>
              ))}
            </fieldset>

            <label className="priceFilter">
              <span>Price range</span>
              <span className="priceRangeValues">
                ₹0 <output htmlFor="maxPrice">₹{maxPrice}</output>
              </span>
              <input
                id="maxPrice"
                className="priceRange"
                type="range"
                min="0"
                max="2000"
                step="50"
                value={maxPrice}
                onChange={(event) => setMaxPrice(event.target.value)}
                aria-label="Maximum price"
              />
            </label>

            <fieldset className="ratingFilters">
              <legend>Customer reviews</legend>
              {[0, 3, 4, 5].map((rating) => (
                <label className="ratingOption" htmlFor={`rating-${rating}`} key={rating}>
                  <input
                    id={`rating-${rating}`}
                    type="radio"
                    name="minimumRating"
                    value={rating}
                    checked={minimumRating === rating}
                    onChange={(event) => setMinimumRating(event.target.value)}
                  />
                  <span className="ratingStars" aria-hidden="true">
                    {rating === 0 ? '☆' : '★'.repeat(rating)}
                  </span>
                  <span>{rating === 0 ? 'Any rating' : `${rating} stars & up`}</span>
                </label>
              ))}
            </fieldset>

            <button type="button" className="applyFilterButton" onClick={applyFilters}>
              Apply filters
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Searchbar
