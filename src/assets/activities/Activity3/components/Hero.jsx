function Hero() {
  return (
    <section className='hero' id='hero'>
      <div className='hero-content'>
        <h1>JSON Powered Landing Page</h1>

        <p>
          A responsive ReactJS landing page that dynamically loads
          and displays people data from a JSON file.
        </p>

        <a href='#persons' className='hero-btn'>
          Explore People
        </a>
      </div>
    </section>
  )
}

export default Hero