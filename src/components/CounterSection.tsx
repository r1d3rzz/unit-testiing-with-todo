import useCounter from "../hooks/useCounter";

const CounterSection = () => {
  const { count, increment, decrement } = useCounter();

  return (
    <div className="border m-5 mx-auto w-1/4 text-center p-5">
      <h1 className="mb-3">Counter App</h1>
      <div className="flex items-center justify-center gap-2">
        <div>
          <button
            className="border rounded-full p-1"
            data-testid="-"
            onClick={decrement}
          >
            -
          </button>
        </div>
        <div>
          <p data-testid="count">{count}</p>
        </div>
        <div>
          <button
            className="border rounded-full p-1"
            data-testid="+"
            onClick={increment}
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
};

export default CounterSection;
