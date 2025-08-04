
import './App.css'
import { useState } from 'react'
import Todo from './components/Todo'



type Todos = {
  id: number,
  text: string,
  completed: boolean
}



function App() {
  const [input, setInput] = useState<string>("")
  const [todos, setTodos] = useState<Todos[]>([]);


  const addTodo = () => {
     if(!input.trim()) return;
      const newTodos = {
        id: Date.now(),
        text: input,
        completed: false
      }

      setTodos((prev) => [...prev, newTodos])

      setInput("")
      
  }

  const completeTodo = (id: number) => {
   setTodos(todos.map((todo) => todo.id === id ? {...todo, completed: true}: todo))
   
  }

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id))

  }



  return (
    <>
      <div className="bg-purple-900 p-2 min-h-screen flex items-center justify-center">
        <div className='max-w-[500px] w-[90%] bg-slate-900 p-4 rounded-md shadow-md'>
       <h1 className='text-center text-white text-2xl'>Todos for the day</h1>
       <div className='flex gap-2 justify-center my-8'>
        <input
        value={input} 
        onChange={(e) => setInput(e.target.value)} 
        type="text" 
        placeholder='Add a new todo' className='flex-[3] border-2 border-gray-500 text-white outline-none rounded-md p-2'/>
        <button onClick={addTodo} className='flex-1 bg-purple-800 cursor-pointer rounded-md text-sm text-white hover:bg-purple-900'>Add Todo</button>

       </div>

       <div>

        <h1 className='text-center text-white text-xl'>todos</h1>
        <>
        {todos.length > 0 ? (
          todos.map((todo) => (
            <Todo key={todo.id} todo={todo} completeTodo={completeTodo} deleteTodo={deleteTodo} />
          ))
        ) : (
          <h1 className='text-red-500 text-center py-4'>No Todos added</h1>
        )}
        </>
        
       </div>
        </div>
       
      </div>
       
    </>
  )
}

export default App
