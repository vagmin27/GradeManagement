import {
  useEffect,
  useState,
} from "react";

import Layout from "../components/Layout";

import API from "../services/api";

import { useNavigate } from "react-router-dom";

function Students() {

  const navigate = useNavigate();

  const [students, setStudents] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {

    fetchStudents();

  }, []);

  const fetchStudents = async () => {

    try {

      const res =
        await API.get(
          "/students"
        );

      setStudents(res.data);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);
    }
  };

  const handleDelete = async (id) => {

  const confirmDelete =
    window.confirm(
      "Remove this student?"
    );

  if (!confirmDelete) return;

  try {

    await API.delete(
      `/students/${id}`
    );

    fetchStudents();

  } catch (error) {

    console.log(error);

    alert("Delete failed");
  }
};

  return (
    <Layout>

      {/* HEADER */}

      <div className="flex items-center justify-between mb-8">

        <div>

          <h1 className="text-4xl font-bold">
            Students
          </h1>

          <p className="text-gray-500 mt-2">
            Dynamic student records
          </p>

        </div>

        <button
          onClick={() => navigate("/register")}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl shadow transition"
        >
          ➕ Add Student
        </button>

      </div>

      {/* TABLE */}

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

        <table className="w-full">

          <thead className="bg-gray-100">

            <tr>

              <th className="p-5 text-left">
                Student ID
              </th>

              <th className="p-5 text-left">
                Name
              </th>

              <th className="p-5 text-left">
                Email
              </th>

              <th className="p-5 text-left">
                Role
              </th>

              <th className="p-5 text-left">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {loading ? (

              <tr>

                <td
                  colSpan="4"
                  className="p-5 text-center"
                >
                  Loading...
                </td>

              </tr>

            ) : students.length === 0 ? (

              <tr>

                <td
                  colSpan="4"
                  className="p-5 text-center"
                >
                  No students found
                </td>

              </tr>

            ) : (

              students.map((s, index) => (

                <tr
                  key={s._id}
                  className="border-b hover:bg-gray-50 transition"
                >

                  <td className="p-5 font-semibold text-blue-600">
                    {s.studentId}
                  </td>

                  <td className="p-5">
                    {s.name}
                  </td>

                  <td className="p-5">
                    {s.email}
                  </td>

                  <td className="p-5 capitalize">
                    {s.role}
                  </td>

                  <td className="p-5">

                    <button
                      onClick={() => handleDelete(s._id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
                    >
                      Remove
                    </button>

                  </td>

                </tr>
              ))
            )}

          </tbody>

        </table>

      </div>

    </Layout>
  );
}

export default Students;