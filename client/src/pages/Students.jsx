import {
  useEffect,
  useState,
} from "react";

import Layout from "../components/Layout";

import API from "../services/api";

function Students() {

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

  return (
    <Layout>

      <div className="flex items-center justify-between mb-8">

        <div>

          <h1 className="text-4xl font-bold">
            Students
          </h1>

          <p className="text-gray-500 mt-2">
            Dynamic student records
          </p>

        </div>

      </div>

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

        <table className="w-full">

          <thead className="bg-gray-100">

            <tr>

              <th className="p-5 text-left">
                Name
              </th>

              <th className="p-5 text-left">
                Email
              </th>

              <th className="p-5 text-left">
                Role
              </th>

            </tr>

          </thead>

          <tbody>

            {loading ? (

              <tr>

                <td
                  colSpan="3"
                  className="p-5 text-center"
                >
                  Loading...
                </td>

              </tr>

            ) : students.length === 0 ? (

              <tr>

                <td
                  colSpan="3"
                  className="p-5 text-center"
                >
                  No students found
                </td>

              </tr>

            ) : (

              students.map((s) => (

                <tr
                  key={s._id}
                  className="border-b"
                >

                  <td className="p-5">
                    {s.name}
                  </td>

                  <td className="p-5">
                    {s.email}
                  </td>

                  <td className="p-5">
                    {s.role}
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