import React, { useState } from 'react'

const AddTodo = ({handleAdd}) => {
    const [inputValue, setInputValue] = useState("");

    function handleClick() {
          handleAdd(inputValue);
          setInputValue("");
    }

return (
  <div className="flex gap-2">
    <input
      type="text"
      value={inputValue}
      onChange={(event) => setInputValue(event.target.value)}
      placeholder="Enter title..."
      className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
    />

    <button
      onClick={handleClick}
      className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
    >
      Add
    </button>
  </div>
);
}

export default AddTodo