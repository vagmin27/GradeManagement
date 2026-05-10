import { useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  const user =
    JSON.parse(
      localStorage.getItem("user")
    );

  const handleLogout = () => {

    localStorage.removeItem("token");

    localStorage.removeItem("user");

    navigate("/");
  };

  return (
    <div className="h-[90px] bg-white shadow-sm flex items-center justify-between px-10 border-b">

      {/* TITLE */}

      <div>

        <h1 className="text-3xl font-bold text-gray-800">
          Grade Management
        </h1>

        <p className="text-gray-500 text-sm mt-1">
          Manage grades efficiently 🚀
        </p>

      </div>

      {/* USER */}

      <div className="flex items-center gap-5">

        <div className="text-right">

          <h2 className="font-bold text-lg">
            {user?.name || "Admin"}
          </h2>

          <p className="text-gray-500 text-sm capitalize">
            {user?.role || "admin"}
          </p>

        </div>

        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-xl transition"
        >
          Logout
        </button>

      </div>

    </div>
  );
}

export default Navbar;