import './App.css'
import Navbar from './components/Navbar.jsx'
import Inicio from './pages/Inicio.jsx'
import { useState, useEffect } from 'react'
import { supabase } from '../utils/supabase'

function App() {
  const [todos, setTodos] = useState([])

  useEffect(() => {
    async function getTodos() {
      const { data: todos } = await supabase.from('paises').select(`nombre, abreviacion, prefijo_telf, continente(nombres), grupo(numero)`)

      if (todos && todos.length > 0) {
        setTodos(todos)
      }
    }

    getTodos()
  }, [])

  console.log(todos)
  return (
    <>
    <Navbar/>
    <Inicio
    
    datos={todos}
    
    />
    </>
  )
}

export default App
