import Sidebar from "../sidebar/Sidebar";

export default function AdminDashboard() {

  const role = localStorage.getItem("role");


  // Restrict Employee Access
  if (role === "employee") {

    return (

      <div className="flex h-screen items-center justify-center">

        <h1 className="text-xl font-semibold text-red-500">

          Access Denied

        </h1>

      </div>

    );

  }


  return (

    <div className="flex h-screen overflow-hidden">

      <Sidebar />


      {/* Main Content */}

      <div className="flex-1 ml-64 p-6 bg-gray-100 overflow-y-auto">


        {/* Header */}

        <div className="bg-white shadow rounded p-4 mb-6">

          <h1 className="text-2xl font-bold">

            Admin Dashboard

          </h1>

          <p className="text-gray-500 mt-1">

            Team performance and assignments overview

          </p>

        </div>


        {/* Dashboard Cards */}

        <div className="grid md:grid-cols-3 gap-6 mb-6">


          <div className="bg-white shadow rounded p-4">

            <p className="text-gray-500">

              Total Employees

            </p>

            <h2 className="text-2xl font-bold">

              24

            </h2>

          </div>


          <div className="bg-white shadow rounded p-4">

            <p className="text-gray-500">

              Tasks Assigned

            </p>

            <h2 className="text-2xl font-bold">

              58

            </h2>

          </div>


          <div className="bg-white shadow rounded p-4">

            <p className="text-gray-500">

              Completed Tasks

            </p>

            <h2 className="text-2xl font-bold">

              41

            </h2>

          </div>


        </div>


        {/* Team Activity Table */}

        <div className="bg-white shadow rounded p-4">

          <h2 className="font-semibold mb-4">

            Team Activity Overview

          </h2>


          <table className="w-full text-sm">

            <thead>

              <tr className="border-b">

                <th className="text-left p-2">

                  Employee

                </th>

                <th className="text-left p-2">

                  Assigned Tasks

                </th>

                <th className="text-left p-2">

                  Completed

                </th>

                <th className="text-left p-2">

                  Status

                </th>

              </tr>

            </thead>


            <tbody>

              <tr className="border-b">

                <td className="p-2">

                  Ravi Kumar

                </td>

                <td className="p-2">

                  12

                </td>

                <td className="p-2">

                  10

                </td>

                <td className="p-2 text-green-600">

                  Active

                </td>

              </tr>


              <tr className="border-b">

                <td className="p-2">

                  Anjali Sharma

                </td>

                <td className="p-2">

                  8

                </td>

                <td className="p-2">

                  6

                </td>

                <td className="p-2 text-yellow-600">

                  Pending

                </td>

              </tr>


              <tr>

                <td className="p-2">

                  Rahul Verma

                </td>

                <td className="p-2">

                  15

                </td>

                <td className="p-2">

                  13

                </td>

                <td className="p-2 text-green-600">

                  Active

                </td>

              </tr>


            </tbody>

          </table>


        </div>


      </div>

    </div>

  );

}