import { useEffect, useState } from 'react'
import AnimeCard from './AnimeCard'
import Loading from './Loading'

function AnimeGrid() {

  const [animeList, setAnimeList] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {

    fetch('https://api.jikan.moe/v4/top/anime')

      .then(response => response.json())

      .then(data => {
        setAnimeList(data.data)
        setLoading(false)
      })

      .catch(error => {
        console.log(error)
        setLoading(false)
      })

  }, [])

  return (
    <section className='anime-section' id='anime'>

      <h2>Top Anime</h2>

      {loading ? (
        <Loading />
      ) : (
        <div className='anime-grid'>

          {animeList.map((anime) => (
            <AnimeCard
              key={anime.mal_id}
              anime={anime}
            />
          ))}

        </div>
      )}

    </section>
  )
}

export default AnimeGrid