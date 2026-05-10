import {
  useEffect,
  useState,
} from "react";

import Layout from "../components/Layout";

import API from "../services/api";

function Subjects() {

  const [subjects, setSubjects] =
    useState([]);

  useEffect(() => {

    fetchSubjects();

  }, []);

  const fetchSubjects = async () => {

    try {

      const res =
        await API.get(
          "/subjects"
        );

      setSubjects(res.data);

    } catch (error) {

      console.log(error);
    }
  };

  return (
    <Layout>

      <h1 className="text-4xl font-bold mb-8">
        Subjects
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {subjects.map((subject) => (

          <div
            key={subject._id}
            className="bg-white p-6 rounded-2xl shadow-lg"
          >

            <h2 className="text-2xl font-bold mb-3">
              {subject.name}
            </h2>

            <p className="text-gray-600 mb-2">
              Code:
              {subject.code}
            </p>

            <p className="text-gray-600">
              Faculty:
              {subject.faculty}
            </p>

          </div>
        ))}

      </div>

    </Layout>
  );
}

export default Subjects;