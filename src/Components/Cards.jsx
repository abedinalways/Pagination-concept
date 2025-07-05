import React from 'react';

const Cards = ({ todo }) => {
  console.log(todo)
  return (
    <div className='card border-2 w-50 flex-col-reverse p-6 mb-4'>
      <h1>{todo.title}</h1>
      <h1>{todo.id}</h1>
    </div>
  );
};

export default Cards;