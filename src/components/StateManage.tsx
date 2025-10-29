import { useState } from "react";

const StateManage = () => {
  const [count, setCount] = useState<number>(0);

  const handleCount = () => {
    setCount((prev) => prev + 1);
  };

  return (
    <div className="flex flex-col gap-4 w-44 ml-32">
      <p>{count}</p>

      <input
        type="number"
        className="border px-2 py-1 rounded"
        value={count}
        onChange={(e) => setCount(e.target.valueAsNumber || 0)} 
      />

      <button className="bg-blue-600 text-white px-3 py-1 rounded">
        {count}
      </button>

      
      <button
        onClick={handleCount}
        className="bg-blue-600 text-white px-3 py-1 rounded"
      >
        Click Me {count}
      </button>
    </div>
  );
};

export default StateManage;
