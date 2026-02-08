import { Header } from "./components/Header";
import { CategoryFilter } from "./components/CategoryFilter";
import { DependencyGrid } from "./components/DependencyGrid";
import { StatusBar } from "./components/StatusBar";
import { DependencyModal } from "./components/DependencyModal";
import { useAutoScan } from "./hooks/useAutoScan";

function App() {
  useAutoScan();

  return (
    <div className="flex h-screen flex-col bg-surface text-text-primary">
      <Header />
      <CategoryFilter />
      <DependencyGrid />
      <StatusBar />
      <DependencyModal />
    </div>
  );
}

export default App;
