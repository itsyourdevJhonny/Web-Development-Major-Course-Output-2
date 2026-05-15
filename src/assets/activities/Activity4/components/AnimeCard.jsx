function AnimeCard({ anime }) {

  return (
    <div className='anime-card'>

      <img
        src={anime.images.jpg.large_image_url}
        alt={anime.title}
      />

      <div className='anime-content'>

        <div className='anime-top'>
          <span className='score'>
            ⭐ {anime.score || 'N/A'}
          </span>

          <span className='episodes'>
            {anime.episodes || '?'} Episodes
          </span>
        </div>

        <h3>{anime.title}</h3>

        <p className='anime-type'>
          {anime.type} • {anime.status}
        </p>

        <p className='anime-description'>
          {anime.synopsis
            ? anime.synopsis.slice(0, 180) + '...'
            : 'No description available.'}
        </p>

        <div className='genre-container'>

          {anime.genres.slice(0, 3).map((genre) => (
            <span className='genre' key={genre.mal_id}>
              {genre.name}
            </span>
          ))}

        </div>

      </div>

    </div>
  )
}

export default AnimeCard