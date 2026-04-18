import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import SearchBar from "./components/SearchBar";
import useDebounce from "./hooks/useDebounce";
import { lazy, Suspense } from "react";

const TaskList = lazy(() => import("./components/TaskList"));

function App() {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");

  //Debounced search
  const debouncedSearch = useDebounce(search, 500);

  const fetchTasks = useCallback(async () => {
    const res = await axios.get(
      `http://localhost:5000/api/tasks?search=${debouncedSearch}`
    );
    setTasks(res.data.data);
  }, [debouncedSearch]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  return (
    <div>
      <h1>Optimized Task Tracker</h1>
      <SearchBar search={search} setSearch={setSearch} />

      <Suspense fallback={<p>Loading...</p>}>
        <TaskList tasks={tasks} />
      </Suspense>
    </div>
  );
}

export default App;