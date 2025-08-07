import React, { useState } from "react";

interface CounterProps {
  list: number[];
  setList: React.Dispatch<React.SetStateAction<number[]>>;
}

const Counter: React.FC<CounterProps> = ({ list, setList }) => {
  const [count, setCount] = useState(0);

  const increment = () => setCount(prev => prev + 1);
  const decrement = () => setCount(prev => (prev > 0 ? prev - 1 : 0));

  const addToList = () => {
    if (count > 0) {
      setList(prev => (prev.includes(count) ? prev : [...prev, count]));
      setCount(0);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6 space-y-4 text-center">
      <h2 className="text-2xl font-bold">Counter</h2>
      <div className="flex items-center justify-center space-x-4">
        <button onClick={decrement} className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600">-</button>
        <span className="text-2xl font-semibold">{count}</span>
        <button onClick={increment} className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600">+</button>
      </div>
      <button onClick={addToList} className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Add</button>
    </div>
  );
};

export default Counter;
