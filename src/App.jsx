import { useState } from 'react';
import './index.css';

function App() {
  // Step 1: Initialize state as an empty array
  const [todos, setTodos] = useState([]);
  const [todo, setTodo] = useState('');

  // Step 2: Function to add items
  const addList = (event) => {
    event.preventDefault();
    if (todo.trim() === '') return; // Prevent adding empty tasks
    setTodos([...todos, todo]); // Add the new task
    setTodo(''); // Clear the input field
  };

  // Step 3: Function to delete an item by its index
  const deleteTodo = (indexToDelete) => {
    const updatedTodos = todos.filter((_, index) => index !== indexToDelete);
    setTodos(updatedTodos);
  };

  return (
    <>
      <div className='bg-cover h-screen flex justify-center items-center flex-col' style={{ backgroundImage: 'url(./src/assets/img/bg.jpg)' }}>
        
        <h1 className='underline decoration-wavy italic text-[#661d38] p-9 font-serif sm:text-2xl lg:text-5xl'>
          Simple Todo List
        </h1>

        <div className='drop-shadow-[0_20px_20px_rgba(102,29,56,0.35)] flex items-center'>
          <input 
            type="text" 
            className="bg-[rgba(180,87,121,0.26)] p-2 text-2xl text-white placeholder-white rounded-md focus:outline-none" 
            placeholder="Enter your task..." 
            style={{ border: "0", boxShadow: "inset 2px 2px 6px #661d38" }} 
            value={todo}
            onChange={(e) => setTodo(e.target.value)}
          />
          <button 
            className='bg-[#661d38] p-2 text-center text-3xl font-extrabold text-[#deccd3] rounded-md hover:bg-[#4a1228] transition duration-300' 
            onClick={addList}
          >
            +
          </button>
        </div>

        {/* Step 4: Display the list of items with Delete buttons */}
        <ul className="mt-6 w-full max-w-md px-4">
          {todos.map((item, index) => (
            <li 
              key={index} 
              className="text-pink-950 text-xl bg-[rgba(255,255,255,0.4)] backdrop-blur-sm px-4 py-2 rounded-md mb-2 flex justify-between items-center shadow-sm"
            >
              <span className="break-all font-medium">{item}</span>
              <button 
                onClick={() => deleteTodo(index)}
                className="ml-4 bg-red-700 text-white text-sm px-3 py-1 rounded hover:bg-red-900 transition duration-200"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default App;