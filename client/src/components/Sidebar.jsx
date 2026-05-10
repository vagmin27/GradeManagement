import { Link } from "react-router-dom";

function Sidebar() {

  return (
    <div className="fixed left-0 top-0 w-[260px] h-screen bg-gradient-to-b from-blue-700 to-blue-900 text-white shadow-2xl z-50">

      {/* LOGO */}

      <div className="p-6 border-b border-white/20">

        <h1 className="text-4xl font-bold">
          GradeSys
        </h1>

      </div>

      {/* MENU */}

      <div className="flex flex-col p-4 gap-3">

        <Link
          to="/dashboard"
          className="p-4 rounded-xl hover:bg-white/20 transition"
        >
          📊 Dashboard
        </Link>

        <Link
          to="/add-marks"
          className="p-4 rounded-xl hover:bg-white/20 transition"
        >
          ➕ Add Marks
        </Link>

        <Link
          to="/grades"
          className="p-4 rounded-xl hover:bg-white/20 transition"
        >
          📝 Grades
        </Link>

        <Link
          to="/students"
          className="p-4 rounded-xl hover:bg-white/20 transition"
        >
          👨‍🎓 Students
        </Link>

        <Link
          to="/subjects"
          className="p-4 rounded-xl hover:bg-white/20 transition"
        >
          📚 Subjects
        </Link>

      </div>

    </div>
  );
}

export default Sidebar;