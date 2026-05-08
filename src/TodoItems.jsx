import React, { useState } from 'react';

const TodoItems = ({ id, title, status, handleDelete, updateAdd }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [inputValue, setInputValue] = useState(title);

  const handleUpdate = () => {
    if (status) return; 
    setIsEditing(true);
  };

  const handleSave = () => {
    const body = {
      title: inputValue,
      status: !status 
    };
    updateAdd(id, body);
    setIsEditing(false);
  };

  return (
  <div className="bg-gray-50 p-4 rounded-lg shadow flex justify-between items-center">
    {isEditing ? (
      <div className="flex gap-2 w-full">
        <input
          type="text"
          value={inputValue}
          disabled={status}
          onChange={(e) => setInputValue(e.target.value)}
          className="flex-1 px-3 py-2 border rounded-lg"
        />

        <button
          onClick={handleSave}
          disabled={status}
          className="bg-green-500 text-white px-3 py-2 rounded-lg hover:bg-green-600"
        >
          Save
        </button>
      </div>
    ) : (
      <>
        <div>
          <p className={`text-lg font-semibold ${status ? " text-gray-400" : "text-gray-700"}`}>
            {title}
          </p>
          <p className={`text-sm ${status ? "text-green-500" : "text-red-500"}`}>
            {status ? "Completed" : "Not Completed"}
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => handleDelete(id)}
            className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600"
          >
            Delete
          </button>

          {!status && (
            <button
              onClick={handleUpdate}
              className="bg-yellow-500 text-white px-3 py-1 rounded-md hover:bg-yellow-600"
            >
              Update
            </button>
          )}
        </div>
      </>
    )}
  </div>
);
};

export default TodoItems;