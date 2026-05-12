import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

function Layout({ children }) {
  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* SIDEBAR */}

      <div className="w-[260px] flex-shrink-0">
        <Sidebar />
      </div>

      {/* RIGHT SIDE */}

      <div className="flex-1 min-w-0 flex flex-col">

        {/* NAVBAR */}

        <Navbar />

        {/* CONTENT */}

        <main className="flex-1 p-8 overflow-x-hidden">
          {children}
        </main>

      </div>

    </div>
  );
}

export default Layout;