function Features() {

  const features = [
    {
      title: 'Live API Data',
      text: 'Fetches anime information dynamically from Jikan API.'
    },
    {
      title: 'Modern UI Design',
      text: 'Beautiful responsive cards with hover animations.'
    },
    {
      title: 'Detailed Anime Info',
      text: 'Displays scores, episodes, genres, and synopsis.'
    }
  ]

  return (
    <section className='features' id='features'>

      <h2>Why AnimeVerse?</h2>

      <div className='feature-grid'>

        {features.map((feature, index) => (
          <div className='feature-card' key={index}>
            <h3>{feature.title}</h3>
            <p>{feature.text}</p>
          </div>
        ))}

      </div>

    </section>
  )
}

export default Features