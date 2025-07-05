import axios from 'axios';
import React, { useEffect, useState } from 'react';
import Cards from './Cards';


const Pagination = () => {
  const [todos, setTodos] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const fetchData = async () => {
    const response = await axios.get(
      'https://jsonplaceholder.typicode.com/todos'
    );
    setTodos(response.data);
  };
  useEffect(() => {
    fetchData();
  }, []);
  const lastIndexPage = currentPage * itemsPerPage;
  const firstIndexPage = lastIndexPage - itemsPerPage;
  const thisPageItems = todos.slice(firstIndexPage, lastIndexPage);
  const pages = [];
  for (let i = 1; i < Math.ceil(todos.length / itemsPerPage); i++) {
    pages.push(i);
  }

  return (
    <>
      <div className=" p-4 flex gap-4 justify-center">
        {thisPageItems.map((todo, index) => {
          return <Cards key={index} todo={todo} />;
        })}
      </div>
      <nav className='flex justify-center '>
        {pages.map((page, index) => {
          return <button
            className='btn mx-2'          
            key={index} onClick={() => setCurrentPage(page)}>{page}</button>;
        })}
      </nav>
    </>
  );
};

export default Pagination;
