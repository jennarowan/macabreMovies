import { useState } from 'react'

const App = () => {

  const [newPerson, setNewPerson] = useState({
    name: "", number:""
  })
  const [searchPerson, setSearchPerson] = useState("")
  const [persons, setPersons] = useState([
    { name: 'Arto Hellas', number: '040-123456', id: 1 },
    { name: 'Ada Lovelace', number: '39-44-5323523', id: 2 },
    { name: 'Dan Abramov', number: '12-43-234345', id: 3 },
    { name: 'Mary Poppendieck', number: '39-23-6423122', id: 4 }
  ])

  const addPerson = (e) => {

    e.preventDefault()

    switch(true) {
      case newPerson.name === "" || newPerson.number === "":
        alert("Fields cannot be blank")
        return
      case persons.filter(
        person => person.name.toLowerCase() === newPerson.name.toLowerCase()
      ).length > 0:
        alert(`${newPerson.name} is already in contacts`)
        return
    }

    const personObject = {
      name: newPerson.name,
      number: newPerson.number,
      id: String(persons.length + 1),
    }

    setPersons(persons.concat(personObject))
    setNewPerson({name: "", number:""})
  }

  const handlePersonChange = (e) => {

    setNewPerson(newPerson => ({
      ...newPerson,
      [e.target.name]: e.target.value
    }))

  }

  const searchForPerson = (e) => {

    setSearchPerson(e.target.value)

  }

  return (
    <div>
      <h1>Phonebook</h1>

      <h2>Search Contacts</h2>
      <div>
        Name:
        <input
          name="name"
          value={searchPerson}
          onChange={searchForPerson}
        />
      </div>

      <h2>Add New Entry</h2>
      <form onSubmit={addPerson}>
        <div>
          <p>
            Name:
            <input
              name="name"
              value={newPerson.name}
              onChange={handlePersonChange}
            />
          </p>
          <p>
            Phone Number:
            <input
              name="number"
              value={newPerson.number}
              onChange={handlePersonChange}
            />
          </p>
        </div>
        <div>
          <button type="submit">Add To Contacts</button>
        </div>
      </form>

      <h2>Contacts</h2>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Phone Number</th>
          </tr>
        </thead>
        <tbody>
          <PhoneNumbers persons={persons} />
        </tbody>
      </table>

    </div>
  )
}

const PhoneNumbers = ({ persons }) => {

  return (
    <>
      {
        persons.map(person =>
          <tr key={person.id}>
            <td>{person.name}</td>
            <td>{person.number}</td>
          </tr>
        )
      }
    </>
  )

}

export default App
