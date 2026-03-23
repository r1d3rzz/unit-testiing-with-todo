import { useState } from "react";

type ReturnType = {
  count: number;
  increment: () => void;
  decrement: () => void;
};

const useCounter = (initial: number = 0): ReturnType => {
  const [count, setCount] = useState(initial);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  return { count, increment, decrement };
};

export default useCounter;
