import { useEffect, useState, useRef } from 'react'
import './style.css'
import Trash from '../../assets/trash.svg'
import api from '../../services/api' //using axios

function Home() {
  const [users, setUsers] = useState([])

  const inputName = useRef()
  const inputAge = useRef()
  const inputEmail = useRef()

  const getUsers = async () => {
    const dataFromApi = await api.get('/users')
    setUsers(dataFromApi.data)
  }

  const createUsers = async () => {
    await api.post('/users', {
      name: inputName.current.value,
      age: inputAge.current.value,
      email: inputEmail.current.value
    })
    getUsers()
  }

  const deleteUser = async (id) => {
    await api.delete(`/users/${id}`)
    getUsers()
  }

  useEffect(() => {
    getUsers()
  }, [])


  return (
    <div className='container'>
      <form action="">
        <h1>User registration</h1>
        <input type="text" name='name' placeholder='Name' ref={inputName} />
        <input type="number" name='age' placeholder='Age' ref={inputAge} />
        <input type="email" name='email' placeholder='Email' ref={inputEmail} />
        <button type='button' onClick={createUsers}>Register</button>
      </form>

      {users.map((user) => {
        return (
          <div key={user.id} className='card'>
            <div>
              <p>Name: <span>{user.name}</span></p>
              <p>Age: <span>{user.age}</span></p>
              <p>Email: <span>{user.email}</span></p>
            </div>
            <button onClick={() => deleteUser(user.id)}>
              <img src={Trash} alt="" />
            </button>
          </div>
        )
      })}

    </div>
  )
}

export default Home
