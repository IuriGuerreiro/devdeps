import { Header } from "./components/Header";
import { CategoryFilter } from "./components/CategoryFilter";
import { DependencyGrid } from "./components/DependencyGrid";
import { StatusBar } from "./components/StatusBar";

function App() {
  return (
    <div className="flex h-screen flex-col bg-surface text-text-primary">
      <Header />
      <CategoryFilter />
      <DependencyGrid />
      <StatusBar />
    </div>
  );
}

export default App;
