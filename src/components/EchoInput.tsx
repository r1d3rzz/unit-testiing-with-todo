import React, { useState } from "react";

const EchoInput = () => {
  const [value, setValue] = useState<string>("");
  const [output, setOutput] = useState<string>("");

  const onSubmitHandler = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setOutput(value);
    setValue("");
  };

  const onChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  };

  return (
    <>
      <form onSubmit={onSubmitHandler}>
        <input data-testid="input" type="text" onChange={onChangeHandler} />
        <button data-testid="submitBtn" type="submit"></button>
      </form>
      <p data-testid="output">{output}</p>
    </>
  );
};

export default EchoInput;
