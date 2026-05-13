import { useState } from 'react'
import FilterBar from '../components/FilterBar'

function Home() {
  const [search, setSearch] = useState('')
  const [countries, setCountries] = useState([])

  const [region, setRegion] = useState('All')
  const [sortBy, setSortBy] = useState('')

  async function handleSearch(e) {
    const value = e.target.value
    setSearch(value)

    if (value.trim() === '') {
      setCountries([])
      return
    }

    const res = await fetch(`https://restcountries.com/v3.1/name/${value}`)
    const data = await res.json()

    if (Array.isArray(data)) {
      setCountries(data)
    } else {
      setCountries([])
    }
  }

  const displayed = [...countries]
    .filter((country) => region === 'All' || country.region === region)
    .sort((a, b) => {
      if (sortBy === 'name') {
        return a.name.common.localeCompare(b.name.common)
      }

      if (sortBy === 'population') {
        return b.population - a.population
      }

      return 0
    })

  return (
    <main className="home">
      <input
        className="search-bar__input"
        type="text"
        placeholder="Search country..."
        value={search}
        onChange={handleSearch}
      />

      <FilterBar
        region={region}
        onRegionChange={setRegion}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />

      <div className="cards-grid">
        {displayed.map((country) => (
          <div className="card" key={country.cca3}>
            <img src={country.flags.png} alt={country.name.common} />
            <h2>{country.name.common}</h2>
            <p>Region: {country.region}</p>
            <p>Population: {country.population}</p>
          </div>
        ))}
      </div>
    </main>
  )
}

export default Home