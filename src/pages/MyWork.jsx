import Sidebar from "../sidebar/Sidebar";
import { useState } from "react";

export default function MyWork() {

  const role = localStorage.getItem("role");

  const username = localStorage.getItem("username");


  /*
  ============================
  ACCESS CONTROL
  ============================
  */

  if (role !== "employee") {

    return (

      <div className="flex h-screen items-center justify-center">

        <h1 className="text-xl font-semibold text-red-500">

          Access Denied

        </h1>

      </div>

    );

  }


  /*
  ============================
  LOAD TASK DATA
  ============================
  */

  const storedTasks =
    JSON.parse(localStorage.getItem("assignedTasks")) || [];


  /*
  FILTER EMPLOYEE TASKS
  */

  const employeeTasks = storedTasks.filter(

    task => task.employee === username

  );


  const [tasks, setTasks] =
    useState(employeeTasks);


  /*
  ============================
  UPDATE STATUS FUNCTION
  ============================
  */

  const markCompleted = (index) => {

    const updatedTasks = [...tasks];

    updatedTasks[index].status = "Completed";

    setTasks(updatedTasks);


    /*
    UPDATE MAIN STORAGE ALSO
    */

    const allTasks =
      JSON.parse(localStorage.getItem("assignedTasks"));

    const updatedAllTasks =
      allTasks.map(task =>

        task.employee === username &&
        task.client === updatedTasks[index].client
          ? { ...task, status: "Completed" }
          : task

      );

    localStorage.setItem(
      "assignedTasks",
      JSON.stringify(updatedAllTasks)
    );

  };


  return (

    <div className="flex h-screen overflow-hidden">

      <Sidebar />


      {/* MAIN CONTENT */}

      <div className="flex-1 md:ml-64 p-6 bg-gray-100 overflow-y-auto">


        {/* HEADER */}

        <div className="bg-white shadow rounded p-4 mb-6">

          <h1 className="text-2xl font-bold">

            My Assigned Work

          </h1>

          <p className="text-gray-500">

            Track your site visits, quotations and meetings

          </p>

        </div>



        {/* TASK TABLE */}

        <div className="bg-white shadow rounded p-4">


          {tasks.length === 0 ? (

            <p className="text-gray-500">

              No tasks assigned yet

            </p>

          ) : (

            <table className="w-full text-sm">


              <thead>

                <tr className="border-b">

                  <th className="text-left p-2">
                    Activity
                  </th>

                  <th className="text-left p-2">
                    Client
                  </th>

                  <th className="text-left p-2">
                    Deadline
                  </th>

                  <th className="text-left p-2">
                    Status
                  </th>

                  <th className="text-left p-2">
                    Action
                  </th>

                </tr>

              </thead>


              <tbody>

                {tasks.map((task, index) => (

                  <tr
                    key={index}
                    className="border-b hover:bg-gray-50"
                  >

                    <td className="p-2">
                      {task.activity}
                    </td>

                    <td className="p-2">
                      {task.client}
                    </td>

                    <td className="p-2">
                      {task.deadline}
                    </td>

                    <td className="p-2">

                      <span
                        className={`px-2 py-1 text-xs rounded text-white
                        ${
                          task.status === "Completed"
                            ? "bg-green-500"
                            : "bg-yellow-500"
                        }`}
                      >

                        {task.status || "Pending"}

                      </span>

                    </td>

                    <td className="p-2">

                      {task.status !== "Completed" && (

                        <button

                          onClick={() =>
                            markCompleted(index)
                          }

                          className="bg-green-600 text-white px-3 py-1 rounded text-xs hover:bg-green-700"

                        >

                          Mark Completed

                        </button>

                      )}

                    </td>

                  </tr>

                ))}

              </tbody>


            </table>

          )}

        </div>


      </div>

    </div>

  );

}