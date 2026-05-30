import UserCard from "./components/UserCard";
import Counter from "./components/counter";

function App() {
  return (
    <div>
      <h1>React Task 4</h1>

      <UserCard
        name="Chetna"
        course="Full stack development"
      />

      <Counter />
    </div>
  );
}

export default App;