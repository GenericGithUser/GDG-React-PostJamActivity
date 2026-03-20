import { use, useState } from 'react'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'
import Header from './components/Header'

function App() {
  const [todos, setTodos] = useState([])
  const [filter, setFilter] = useState('')

  const addTodo = (text, date, priority, category) => {
    setTodos([...todos, { id: Date.now(), text, date, category, priority, completed: false }])
  }

  const getCategories = (todos) =>{
     let cat = []
     todos.forEach(x => {
        if (cat.includes(x.category)) {
          return
        }
        else{
          cat.push(x.category)
        }
     });
     return cat;
  }
  const toggleComplete = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const getCurrentDate = () => {
    const days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']
    const months = ['January','February','March','April','May','June','July','August','September','October','November','December']
    const now = new Date()
    const getOrdinal = (n) => {
      const s = ['th','st','nd','rd'], v = n % 100
      return n + (s[(v - 20) % 10] || s[v] || s[0])
    }
    return `${days[now.getDay()]}, ${getOrdinal(now.getDate())} ${months[now.getMonth()]}`
  }

  return (
    <div className="max-w-[500px] mx-auto py-8 px-4 min-h-screen" style={{ background: '#18191b' }}>
      <Header taskCount={todos.length} currentDate={getCurrentDate()} />
      <div className="bg-bg-card rounded-3xl p-6 shadow-lg">
        {todos.length === 0 ? 
        <p></p>
        :<>
        <label htmlFor="addFilter" className='text-taupe-50'>Filter By: </label>
        <select name="addFilter" id="addFilter" 
        className='border-2 border-google-yellow rounded-xl bg-white px-2 py-1 outline-none transition-all bg-bg-card text-black focus:border-google-blue focus:shadow-[0_0_0_3px_rgba(66,133,244,0.1)]'
        value={filter} onChange={(x)=>{setFilter(x.target.value)}}
        >
          <option value="">None</option>
          {getCategories(todos).map(x => {
            return (
              <option value={x}>{x}</option>
            )
          })}
        </select>
        </>
        }
        <TodoList todos={todos} filter={filter} toggleComplete={toggleComplete} deleteTodo={deleteTodo} />
        <TodoInput addTodo={addTodo} />
      </div>

      <footer className="fixed bottom-0 left-0 right-0 text-center py-4 bg-bg-body border-t border-bg-card-hover text-sm text-google-yellow/30">
        © {new Date().getFullYear()} GDGCoc PUP. All Rights Reserved.
      </footer>
    </div>
  )
}

export default App