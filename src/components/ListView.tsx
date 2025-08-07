import React, { useMemo, useState } from "react";

interface ListViewProps {
  list: number[];
  setList: React.Dispatch<React.SetStateAction<number[]>>;
}

const ListView: React.FC<ListViewProps> = ({ list, setList }) => {
  const [sortAsc, setSortAsc] = useState(true);

  const sortedList = useMemo(() => {
    const copied = [...list];
    return sortAsc ? copied.sort((a, b) => a - b) : copied.sort((a, b) => b - a);
  }, [list, sortAsc]);

  const highest = Math.max(...list, -Infinity);
  const lowest = Math.min(...list, Infinity);

  const toggleSort = () => setSortAsc(prev => !prev);

  if (list.length === 0) {
    return (
      <div className="bg-white p-6 rounded-xl shadow text-center text-gray-500">
        No numbers added yet.
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Number List</h2>
        <div className="space-x-2">
          <button onClick={toggleSort} className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">
            Sort: {sortAsc ? "Ascending ↑" : "Descending ↓"}
          </button>
          <button onClick={() => setList([])} className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600">
            Reset List
          </button>
        </div>
      </div>
      <ul className="space-y-2">
        {sortedList.map(num => (
          <li key={num}
              className={`p-2 rounded text-center font-medium ${
                num === highest ? "bg-green-100 text-green-700" :
                num === lowest ? "bg-red-100 text-red-700" :
                "bg-gray-100 text-gray-800"
              }`}>
            {num}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ListView;
