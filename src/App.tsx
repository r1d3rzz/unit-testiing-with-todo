import Header from "./components/Header";
import TodoSection from "./components/TodoSection";
import { TodoContextProvider } from "./context/TodoContext";

const App = () => {
  return (
    <div>
      <Header />
      <TodoContextProvider>
        <TodoSection />
      </TodoContextProvider>
    </div>
  );
};

export default App;
