import Counter from "./components/Counter";
import ListView from "./components/ListView";
import { useEffect, useState } from "react";

function App() {
  const [list, setList] = useState<number[]>(() => {
    const saved = localStorage.getItem("numberList");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("numberList", JSON.stringify(list));
  }, [list]);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-md mx-auto space-y-6">
        <Counter list={list} setList={setList} />
        <ListView list={list} setList={setList} />
      </div>
    </div>
  );
}

export default App;
