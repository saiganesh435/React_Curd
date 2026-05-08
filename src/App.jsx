import React from 'react'
import Todos from './Todos'

const App = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="w-full max-w-xl bg-white shadow-lg rounded-xl p-6">
        <h1 className="text-2xl font-bold text-center mb-4">Todo App</h1>
        <Todos />
      </div>
    </div>
  );
};

export default App