function PersonCard({ person }) {
  return (
    <div className='person-card'>
      <img src={person.image} alt={person.name} />

      <div className='person-content'>
        <h3>{person.name}</h3>
        <p>{person.role}</p>
        <span>{person.email}</span>
      </div>
    </div>
  )
}

export default PersonCard