import {
  useEffect,
  useState,
} from "react";

import Layout from "../components/Layout";
import API from "../services/api";

import { useNavigate } from "react-router-dom";

function Dashboard() {

  const [students, setStudents] =
    useState([]);

  const [subjects, setSubjects] =
    useState([]);

  const [grades, setGrades] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {

    fetchDashboardData();

  }, []);

  const navigate = useNavigate();

  // const [loading, setLoading] =
  // useState(true);

  const fetchDashboardData =
    async () => {

      try {

        const [
          studentsRes,
          subjectsRes,
          gradesRes,
        ] = await Promise.all([

          API.get("/students"),

          API.get("/subjects"),

          API.get("/grades"),
        ]);

        setStudents(
          studentsRes.data
        );

        setSubjects(
          subjectsRes.data
        );

        setGrades(
          gradesRes.data
        );

      } catch (error) {

        console.log(error);

      } finally {

        setLoading(false);
      }
    };

  // GPA

  const averageGPA =
    grades.length > 0
      ? (
        grades.reduce(
          (acc, curr) =>
            acc +
            curr.totalMarks,
          0
        ) /
        grades.length /
        10
      ).toFixed(1)
      : 0;

  // PASS %

  const passedStudents =
    grades.filter(
      (g) => g.grade !== "F"
    ).length;

  const passPercentage =
    grades.length > 0
      ? (
        (passedStudents /
          grades.length) *
        100
      ).toFixed(0)
      : 0;

  const stats = [
    {
      title: "Total Students",
      value: students.length,
      color: "bg-blue-500",
    },

    {
      title: "Average GPA",
      value: averageGPA,
      color: "bg-green-500",
    },

    {
      title: "Pass Percentage",
      value: `${passPercentage}%`,
      color: "bg-purple-500",
    },

    {
      title: "Total Subjects",
      value: subjects.length,
      color: "bg-orange-500",
    },
  ];

  return (
    <Layout>

      <div className="max-w-[1400px] mx-auto w-full">

        {/* HEADER */}

        <div className="flex items-center justify-between mb-8">

          <div>

            <h1 className="text-4xl font-bold text-gray-800">
              Dashboard
            </h1>

            <p className="text-gray-500 mt-2">
              Real-time analytics 🚀
            </p>

          </div>

          <button className="bg-blue-600 hover:bg-blue-700 transition text-white px-6 py-3 rounded-xl shadow">
            Generate Report
          </button>

        </div>

        {/* LOADING */}

        {loading ? (

          <div className="text-2xl font-semibold">
            Loading Dashboard...
          </div>

        ) : (

          <>
            {/* STATS */}

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">

              {stats.map((item, index) => (

                <div
                  key={index}
                  className={`${item.color} text-white p-6 rounded-2xl shadow-lg hover:scale-105 transition duration-300 min-w-0`}
                >

                  <h2 className="text-lg font-semibold opacity-90">
                    {item.title}
                  </h2>

                  <p className="text-4xl font-bold mt-4">
                    {item.value}
                  </p>

                </div>
              ))}

            </div>

            {/* MAIN GRID */}

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

              {/* QUICK ACTIONS */}

              <div className="bg-white rounded-2xl shadow p-6 min-w-0">

                <h2 className="text-2xl font-bold mb-6">
                  Quick Actions
                </h2>

                <div className="flex flex-col gap-4">

                  <button
                    onClick={() => navigate("/students")}
                    className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-xl transition"
                  >
                    Add Student
                  </button>

                  <button
                    onClick={() => navigate("/add-marks")}
                    className="bg-green-600 hover:bg-green-700 text-white p-3 rounded-xl transition"
                  >
                    Add Marks
                  </button>

                  <button
                    onClick={() => navigate("/grades")}
                    className="bg-purple-600 hover:bg-purple-700 text-white p-3 rounded-xl transition"
                  >
                    Publish Results
                  </button>

                  <button
                    onClick={() => window.print()}
                    className="bg-orange-500 hover:bg-orange-600 text-white p-3 rounded-xl transition"
                  >
                    Download Reports
                  </button>

                </div>

              </div>

              {/* RECENT GRADES */}

              <div className="bg-white rounded-2xl shadow p-6 lg:col-span-2 min-w-0">

                <h2 className="text-2xl font-bold mb-6">
                  Recent Grades
                </h2>

                <div className="space-y-5">

                  {grades.length === 0 ? (

                    <p className="text-gray-500">
                      No grades found
                    </p>

                  ) : (

                    grades
                      .slice(0, 5)
                      .map((g) => (

                        <div
                          key={g._id}
                          className="flex items-center justify-between border-b pb-4"
                        >

                          <div>

                            <h3 className="font-semibold text-lg">
                              {
                                g.student?.name
                              }
                            </h3>

                            <p className="text-gray-500">
                              {
                                g.subject?.name
                              }
                            </p>

                          </div>

                          <div className="text-right">

                            <p className="font-bold text-blue-600 text-xl">
                              {g.grade}
                            </p>

                            <p className="text-gray-500">
                              {
                                g.totalMarks
                              }{" "}
                              Marks
                            </p>

                          </div>

                        </div>
                      ))
                  )}

                </div>

              </div>

            </div>

            {/* RECENT ACTIVITY */}

            <div className="bg-white rounded-2xl shadow p-6 mt-8 min-w-0">

              <h2 className="text-2xl font-bold mb-6">
                Recent Activities
              </h2>

              <div className="space-y-4">

                {grades
                  .slice(0, 4)
                  .map((g) => (

                    <div
                      key={g._id}
                      className="flex items-center justify-between border-b pb-3"
                    >

                      <p className="text-gray-700">

                        {
                          g.student?.name
                        }{" "}

                        received{" "}

                        <span className="font-semibold">
                          {g.grade}
                        </span>

                        {" "}in{" "}

                        {
                          g.subject?.name
                        }

                      </p>

                      <span className="text-sm text-gray-400">
                        Recently
                      </span>

                    </div>
                  ))}

              </div>

            </div>

          </>
        )}

      </div>

    </Layout>
  );
}

export default Dashboard;