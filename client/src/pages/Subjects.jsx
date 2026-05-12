import {
  useEffect,
  useState,
} from "react";

import Layout from "../components/Layout";

import API from "../services/api";

function Subjects() {

  const [subjects, setSubjects] =
    useState([]);

  const [sortType, setSortType] =
    useState("latest");

  const [form, setForm] =
    useState({
      name: "",
      subjectId: "",
      code: "",
      faculty: "",
      hardness: "",
    });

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

  // ADD SUBJECT

  const handleAddSubject =
    async (e) => {

      e.preventDefault();

      try {

        const res =
          await API.post(
            "/subjects",
            form
          );

        setSubjects([
          res.data,
          ...subjects,
        ]);

        setForm({
          name: "",
          subjectId: "",
          code: "",
          faculty: "",
          hardness: "",
        });

      } catch (error) {

        console.log(error);

        alert(
          "Failed to add subject"
        );
      }
    };

  // HARDNESS LABEL

  const getDifficulty =
    (hardness) => {

      if (hardness <= 3)
        return {
          text: "Easy",
          color:
            "bg-green-500",
        };

      if (hardness <= 7)
        return {
          text: "Moderate",
          color:
            "bg-yellow-500",
        };

      return {
        text: "Hard",
        color:
          "bg-red-500",
      };
    };

  // SORTING

  const sortedSubjects =
    [...subjects];

  if (sortType === "hard") {

    sortedSubjects.sort(
      (a, b) =>
        b.hardness -
        a.hardness
    );
  }

  if (sortType === "easy") {

    sortedSubjects.sort(
      (a, b) =>
        a.hardness -
        b.hardness
    );
  }

  if (
    sortType === "alphabetical"
  ) {

    sortedSubjects.sort(
      (a, b) =>
        a.name.localeCompare(
          b.name
        )
    );
  }

const handleDeleteSubject =
  async (id) => {

    const confirmDelete =
      window.confirm(
        "Delete this subject?"
      );

    if (!confirmDelete)
      return;

    try {

      await API.delete(
        `/subjects/${id}`
      );

      setSubjects(
        subjects.filter(
          (s) =>
            s._id !== id
        )
      );

    } catch (error) {

      console.log(error);

      alert(
        "Delete failed"
      );
    }
  };


  return (
    <Layout>

      {/* HEADER */}

      <div className="flex items-center justify-between mb-8">

        <div>

          <h1 className="text-4xl font-bold">
            Subjects
          </h1>

          <p className="text-gray-500 mt-2">
            Manage subjects dynamically
          </p>

        </div>

        {/* SORT */}

        <select
          value={sortType}
          onChange={(e) =>
            setSortType(
              e.target.value
            )
          }
          className="border p-3 rounded-xl shadow"
        >

          <option value="latest">
            Latest Updated
          </option>

          <option value="hard">
            Hard Subjects First
          </option>

          <option value="easy">
            Easy Subjects First
          </option>

          <option value="alphabetical">
            Alphabetical Order
          </option>

        </select>

      </div>

      {/* ADD SUBJECT */}

      <form
        onSubmit={
          handleAddSubject
        }
        className="bg-white p-6 rounded-2xl shadow-lg mb-8"
      >

        <h2 className="text-2xl font-bold mb-6">
          Add Subject
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">

          <input
            type="text"
            placeholder="Subject Name"
            value={form.name}
            onChange={(e) =>
              setForm({
                ...form,
                name:
                  e.target.value,
              })
            }
            className="border p-3 rounded-xl"
            required
          />

          <input
            type="text"
            placeholder="Subject ID"
            value={form.subjectId}
            onChange={(e) =>
              setForm({
                ...form,
                subjectId:
                  e.target.value,
              })
            }
            className="border p-3 rounded-xl"
            required
          />

          <input
            type="text"
            placeholder="Subject Code"
            value={form.code}
            onChange={(e) =>
              setForm({
                ...form,
                code:
                  e.target.value,
              })
            }
            className="border p-3 rounded-xl"
            required
          />

          <input
            type="text"
            placeholder="Faculty Name"
            value={form.faculty}
            onChange={(e) =>
              setForm({
                ...form,
                faculty:
                  e.target.value,
              })
            }
            className="border p-3 rounded-xl"
            required
          />

          <input
            type="number"
            min="0"
            max="10"
            placeholder="Hardness (0-10)"
            value={form.hardness}
            onChange={(e) =>
              setForm({
                ...form,
                hardness:
                  e.target.value,
              })
            }
            className="border p-3 rounded-xl"
            required
          />

        </div>

        <button
          className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl transition"
        >
          ➕ Add Subject
        </button>

      </form>

      {/* SUBJECTS */}

      <div className="max-h-[500px] overflow-y-auto pr-2">

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

          {sortedSubjects.map(
            (subject) => {

              const difficulty =
                getDifficulty(
                  subject.hardness
                );

              return (

                <div
                  key={subject._id}
                  className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition"
                >

                  <div className="flex items-center justify-between mb-4">

                    <h2 className="text-2xl font-bold">
                      {subject.name}
                    </h2>

                    <span
                      className={`${difficulty.color} text-white px-3 py-1 rounded-full text-sm`}
                    >
                      {
                        difficulty.text
                      }
                    </span>

                  </div>

                  <p className="text-gray-600 mb-2">
                    <span className="font-semibold">
                      Subject ID:
                    </span>{" "}
                    {
                      subject.subjectId
                    }
                  </p>

                  <p className="text-gray-600 mb-2">
                    <span className="font-semibold">
                      Code:
                    </span>{" "}
                    {subject.code}
                  </p>

                  <p className="text-gray-600 mb-2">
                    <span className="font-semibold">
                      Faculty:
                    </span>{" "}
                    {
                      subject.faculty
                    }
                  </p>

                  <p className="text-gray-600">
                    <span className="font-semibold">
                      Hardness:
                    </span>{" "}
                    {
                      subject.hardness
                    }
                    /10
                  </p>

                  <button
                    onClick={() =>
                      handleDeleteSubject(
                        subject._id
                      )
                    }
                    className="mt-4 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl transition"
                  >
                    ❌ Remove Subject
                  </button>

                </div>
              );
            }
          )}

        </div>

      </div>

    </Layout>
  );
}

export default Subjects;