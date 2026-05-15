import persons from '../data/persons.json'
import PersonCard from './PersonCard'

function Persons() {
  return (
    <section className='persons' id='persons'>
      <h2>Our Team</h2>

      <div className='persons-grid'>
        {persons.map(person => (
          <PersonCard key={person.id} person={person} />
        ))}
      </div>
    </section>
  )
}

export default Persons