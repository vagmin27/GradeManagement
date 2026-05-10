import Sidebar from "./Sidebar";

import Navbar from "./Navbar";

function Layout({ children }) {

  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* SIDEBAR */}

      <Sidebar />

      {/* MAIN CONTENT */}

      <div className="flex-1 ml-[260px]">

        <Navbar />

        <main className="p-8">
          {children}
        </main>

      </div>

    </div>
  );
}

export default Layout;