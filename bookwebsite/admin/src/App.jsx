import Sidebar from "./components/SideBar";
import Navbar from "./components/NavBar";

function App() {
  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex flex-col flex-1">
        {/* Navbar */}
        <Navbar />

        {/* Empty Page Content Area */}
        <main className="flex-1 overflow-y-auto p-6 bg-gray-50">
          {/* Page content removed */}
        </main>
      </div>
    </div>
  );
}

export default App;
