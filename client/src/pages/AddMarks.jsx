import { useState } from "react";
import Layout from "../components/Layout";
import API from "../services/api";

function AddMarks() {

  const [form, setForm] =
    useState({
      student: "",
      subject: "",
      internal: "",
      external: "",
    });

  const [success, setSuccess] =
    useState("");

  const [error, setError] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const total =
    Number(form.internal || 0) +
    Number(form.external || 0);

  const calculateGrade = () => {
    if (total >= 90) return "O";
    if (total >= 80) return "A";
    if (total >= 70) return "B";
    if (total >= 60) return "C";
    if (total >= 50) return "D";
    return "F";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess("");
    setError("");
    try {
      setLoading(true);
      await API.post(
        "/grades",
        {
          student: form.student,
          subject: form.subject,
          internalMarks: form.internal,
          externalMarks: form.external,
        }
      );
      setSuccess(
        "Marks added successfully!"
      );
      setForm({
        student: "",
        subject: "",
        internal: "",
        external: "",
      });
    } catch (error) {
      console.log(error);
      setError(
        error.response?.data?.message ||
        "Failed to add marks"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-800">
              Add Marks
            </h1>
            <p className="text-gray-500 mt-2">
              Enter student marks and grades
            </p>
          </div>
        </div>
        <div className="bg-white p-8 rounded-2xl shadow-lg">
          {success && (
            <div className="bg-green-100 text-green-700 p-3 rounded-lg mb-6">
              {success}
            </div>
          )}
          {error && (
            <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-6">
              {error}
            </div>
          )}
          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            <div>
              <label className="block font-medium mb-2">
                Student ID
              </label>
              <input
                type="text"
                placeholder="Enter Student MongoDB ID"
                value={form.student}
                className="w-full border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                onChange={(e) =>
                  setForm({
                    ...form,
                    student: e.target.value,
                  })
                }
              />
            </div>
            <div>
              <label className="block font-medium mb-2">
                Subject ID
              </label>
              <input
                type="text"
                placeholder="Enter Subject MongoDB ID"
                value={form.subject}
                className="w-full border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                onChange={(e) =>
                  setForm({
                    ...form,
                    subject: e.target.value,
                  })
                }
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block font-medium mb-2">
                  Internal Marks
                </label>
                <input
                  type="number"
                  placeholder="Out of 30"
                  value={form.internal}
                  className="w-full border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
                  onChange={(e) =>
                    setForm({
                      ...form,
                      internal: e.target.value,
                    })
                  }
                />
              </div>
              <div>
                <label className="block font-medium mb-2">
                  External Marks
                </label>
                <input
                  type="number"
                  placeholder="Out of 70"
                  value={form.external}
                  className="w-full border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
                  onChange={(e) =>
                    setForm({
                      ...form,
                      external: e.target.value,
                    })
                  }
                />
              </div>
            </div>
            {/* SUMMARY */}
            <div className="bg-gray-100 p-5 rounded-2xl">
              <h2 className="text-xl font-bold mb-4">
                Grade Summary
              </h2>
              <div className="flex justify-between mb-2">
                <span>Total Marks</span>
                <span className="font-bold">
                  {total}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Grade</span>
                <span className="font-bold text-blue-600">
                  {calculateGrade()}
                </span>
              </div>
            </div>
            <button
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 transition text-white p-4 rounded-xl font-semibold"
            >
              {
                loading
                  ? "Submitting..."
                  : "Submit Marks"
              }
            </button>
          </form>
        </div>
      </div>
    </Layout>
  );
}

export default AddMarks;