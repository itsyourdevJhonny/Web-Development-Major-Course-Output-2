function Features() {
  const features = [
    {
      title: 'Dynamic JSON Data',
      text: 'Loads person information directly from local JSON files.'
    },
    {
      title: 'Responsive UI',
      text: 'Looks amazing on desktop, tablet, and mobile devices.'
    },
    {
      title: 'Interactive Components',
      text: 'Smooth animations and hover effects for modern experience.'
    }
  ]

  return (
    <section className='features' id='features'>
      <h2>Features</h2>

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