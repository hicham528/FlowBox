import { Navigation } from "./components/Navigation";
import { Footer } from "./components/Footer";
import AppRoutes from "./components/index";

export default function App() {
  return (
    <div className="min-h-screen bg-[#E8DFD5]">
      <Navigation />
      <main>
        <AppRoutes />
      </main>
      <Footer />
    </div>
  );
}