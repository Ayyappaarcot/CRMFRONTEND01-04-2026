import Sidebar from "../sidebar/Sidebar";
import { useState } from "react";

export default function AssignWork() {

  const role = localStorage.getItem("role");


  /*
  ============================
  ACCESS CONTROL
  ============================
  */

  if (role === "employee") {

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
  LOCAL STORAGE TASK DATA
  ============================
  */

  const storedTasks =
    JSON.parse(localStorage.getItem("assignedTasks")) || [];


  const [tasks, setTasks] = useState(storedTasks);


  /*
  ============================
  FORM STATE
  ============================
  */

  const [formData, setFormData] = useState({

    employee: "",
    activity: "",
    client: "",
    deadline: ""

  });


  /*
  ============================
  INPUT HANDLER
  ============================
  */

  const handleChange = (e) => {

    setFormData({

      ...formData,
      [e.target.name]: e.target.value

    });

  };


  /*
  ============================
  SUBMIT HANDLER
  ============================
  */

  const handleSubmit = (e) => {

    e.preventDefault();

    if (!formData.employee) return;


    const updatedTasks = [...tasks, formData];

    setTasks(updatedTasks);

    localStorage.setItem(
      "assignedTasks",
      JSON.stringify(updatedTasks)
    );


    setFormData({

      employee: "",
      activity: "",
      client: "",
      deadline: ""

    });

  };


  return (

    <div className="flex h-screen overflow-hidden">

      <Sidebar />


      {/* MAIN CONTENT */}

      <div className="flex-1 ml-64 p-6 bg-gray-100 overflow-y-auto">


        {/* HEADER */}

        <div className="bg-white shadow rounded p-4 mb-6">

          <h1 className="text-2xl font-bold">

            Assign Field Work

          </h1>

          <p className="text-gray-500">

            Assign site visits, quotation follow-ups and installation tasks

          </p>

        </div>



        {/* ASSIGN FORM */}

        <div className="bg-white shadow rounded p-4 mb-6">

          <h2 className="font-semibold mb-4">

            Assign New Task

          </h2>


          <form
            onSubmit={handleSubmit}
            className="grid md:grid-cols-4 gap-4"
          >


            {/* Employee */}

            <select
              name="employee"
              value={formData.employee}
              onChange={handleChange}
              className="border p-2 rounded"
              required
            >

              <option value="">Select Employee</option>

              <option>Ravi Kumar</option>

              <option>Anjali Sharma</option>

              <option>Rahul Verma</option>

            </select>



            {/* Activity */}

            <select
              name="activity"
              value={formData.activity}
              onChange={handleChange}
              className="border p-2 rounded"
              required
            >

              <option value="">Select Activity</option>

              <option>Site Visit</option>

              <option>Quotation Follow-up</option>

              <option>Installation Support</option>

              <option>Client Meeting</option>

            </select>



            {/* Client */}

            <input
              type="text"
              name="client"
              placeholder="Client Name"
              value={formData.client}
              onChange={handleChange}
              className="border p-2 rounded"
              required
            />



            {/* Deadline */}

            <input
              type="date"
              name="deadline"
              value={formData.deadline}
              onChange={handleChange}
              className="border p-2 rounded"
              required
            />


            {/* Submit Button */}

            <button
              type="submit"
              className="bg-blue-600 text-white rounded p-2 md:col-span-4 hover:bg-blue-700"
            >

              Assign Task

            </button>

          </form>

        </div>



        {/* TASK LIST */}

        <div className="bg-white shadow rounded p-4">

          <h2 className="font-semibold mb-4">

            Assigned Tasks List

          </h2>


          <table className="w-full text-sm">


            <thead>

              <tr className="border-b">

                <th className="text-left p-2">Employee</th>

                <th className="text-left p-2">Activity</th>

                <th className="text-left p-2">Client</th>

                <th className="text-left p-2">Deadline</th>

              </tr>

            </thead>


            <tbody>

              {tasks.map((task, index) => (

                <tr
                  key={index}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="p-2">

                    {task.employee}

                  </td>

                  <td className="p-2">

                    {task.activity}

                  </td>

                  <td className="p-2">

                    {task.client}

                  </td>

                  <td className="p-2">

                    {task.deadline}

                  </td>

                </tr>

              ))}

            </tbody>


          </table>

        </div>


      </div>

    </div>

  );

}