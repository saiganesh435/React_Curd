/** @format */

import React, { useEffect, useState } from 'react';
import AddTodo from './AddTodo';
import TodoItems from './TodoItems';

const Todos = () => {
	const [data, setData] = useState([]);
	const [status, setStatus] = useState(false);
	const [loading, setLoading] = useState(false);
	const handleAdd = (inputValue) => {
		const newTodoData = {
			title: inputValue,
			status: false,
		};
		let results = fetch('http://localhost:3000/todos', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify(newTodoData),
		});
		results.then(() => {
			setStatus(!status);
		});
		results.catch((error) => {
			console.log(error);
		});
	};

	async function fetchData() {
		try {
			setLoading(true);
			let response = await fetch('http://localhost:3000/todos');
			let data = await response.json();
			setData(data);
			setLoading(false);
		} catch (error) {
			console.log(error);
			setLoading(false);
		}
	}

	const handleDelete = (id) => {
		let result = fetch(`http://localhost:3000/todos/${id}`, {
			method: "DELETE",
		});
		result.then(() => {
			setStatus(!status);
		});
	};

  const updateAdd = (id,body)=>{
    let result = fetch(`http://localhost:3000/todos/${id}`,{
       method:"PATCH",
       headers: {
         "Content-Type":"application/json",
       },
       body: JSON.stringify(body),
    });
    result.then(()=>{
   
      setStatus((prev) => !prev);
    });
  };

	useEffect(() => {
		fetchData();
	}, [status]);

return (
  <div className="space-y-4">
    <AddTodo handleAdd={handleAdd} />

    {loading ? (
      <h2 className="text-center text-gray-500">Loading...</h2>
    ) : (
      <div className="space-y-3">
        {data.map((item) => (
          <TodoItems
            key={item.id}
            {...item}
            handleDelete={handleDelete}
            updateAdd={updateAdd}
          />
        ))}
      </div>
    )}
  </div>
);
};

export default Todos;
