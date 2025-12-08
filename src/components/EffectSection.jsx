import { useEffect, useState } from "react";
import Button from './Button/Button'
import Modal from './Modal/Modal'

function useInput(defaultValue = "") {
  const [value, setValue] = useState(defaultValue);

  return {
    value,
    onChange: (event) => setValue(event.target.value),
  };
}

export default function EffectSection() {
 const input = useInput()
 const [modal, setModal] = useState(false)
 const [loading, setLoading] = useState(false)
 const [users, setUsers] = useState([])

 useEffect(() => {
    async function fetchUsers() {
    setLoading(true)
    const response = await fetch('https://jsonplaceholder.typicode.com/users')
    const users = await response.json()
    setUsers(users)
    setLoading(false)
}
  fetchUsers()
 }, [])

    return (
       <section>
        <h3>Effects</h3>

        <Button style= {{ marginBottom:'1rem' }}onClick={() => setModal(true)}>Открыть информацю</Button>

        <Modal open={modal}>
            <h3>Hello from modal</h3>
            <p>hello</p>
            <Button onClick={() => setModal(false)}>Close Modal</Button>
        </Modal>

        { loading && <p>Loading...</p>}

        {!loading && (
         <>
          <input type="text" className="control" {... input}/>
          <ul>
            {users
            .filter(user => user.name.toLowerCase().includes(input.value.toLowerCase())).map(user => (
                <li key={user.id}>{user.name}</li>
            ))}
            </ul>
            </>
            )}
       </section>
    )
}