import { Link } from 'react-router-dom'
import CountryCard from '../components/CountryCard'
import { useFavourites } from '../context/FavouritesContext'

function Favourites() {
  const { favourites } = useFavourites()

  if (favourites.length === 0) {
    return (
      <section className="page">
        <h1>Favourites</h1>

        <p>No countries saved yet.</p>

        <Link to="/">Go back and explore countries</Link>
      </section>
    )
  }

  return (
    <section className="page">
      <h1>Favourites</h1>

      <div className="cards-grid">
        {favourites.map((country) => (
          <CountryCard
            key={country.cca3}
            country={country}
          />
        ))}
      </div>
    </section>
  )
}

export default Favourites