import {
  useEffect,
  useState,
} from "react";

import Layout from "../components/Layout";

import API from "../services/api";

function StudentGrades() {

  const [grades, setGrades] =
    useState([]);

  useEffect(() => {

    fetchGrades();

  }, []);

  const fetchGrades = async () => {

    try {

      const res =
        await API.get(
          "/grades"
        );

      setGrades(res.data);

    } catch (error) {

      console.log(error);
    }
  };

  return (
    <Layout>

      <h1 className="text-4xl font-bold mb-8">
        Student Grades
      </h1>

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

        <table className="w-full">

          <thead className="bg-blue-600 text-white">

            <tr>

              <th className="p-5 text-left">
                Student
              </th>

              <th className="p-5 text-left">
                Subject
              </th>

              <th className="p-5 text-left">
                Marks
              </th>

              <th className="p-5 text-left">
                Grade
              </th>

            </tr>

          </thead>

          <tbody>

            {grades.map((g) => (

              <tr
                key={g._id}
                className="border-b"
              >

                <td className="p-5">
                  {g.student?.name}
                </td>

                <td className="p-5">
                  {g.subject?.name}
                </td>

                <td className="p-5">
                  {g.totalMarks}
                </td>

                <td className="p-5 font-bold text-blue-600">
                  {g.grade}
                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </Layout>
  );
}

export default StudentGrades;