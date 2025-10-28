import "./App.css";
import Todos from './components/Todos'
import Counter from "./components/Counter"

function App() {
	return (
		<div>
      <h1>React State & Events</h1>
      <Counter />
      <hr />
      <Todos/>
		</div>
	);
}

export default App;
