import Sidebar from "../sidebar/Sidebar";

export default function Activities() {

  /*
  ============================
  ACTIVITY DEMO DATA
  ============================
  */

  let activities = JSON.parse(localStorage.getItem("lightingActivities")) || [

    {
      activity: "Site Visit",
      client: "Sri Lakshmi Constructions",
      assignedTo: "Ravi Kumar",
      date: "02-Apr-2026",
      status: "Completed"
    },

    {
      activity: "Quotation Follow-up",
      client: "Sunrise Electricals",
      assignedTo: "Anjali Sharma",
      date: "03-Apr-2026",
      status: "Pending"
    },

    {
      activity: "Installation Support",
      client: "Metro Infra Projects",
      assignedTo: "Rahul Verma",
      date: "05-Apr-2026",
      status: "Scheduled"
    },

    {
      activity: "Client Meeting",
      client: "Green City Builders",
      assignedTo: "Ravi Kumar",
      date: "06-Apr-2026",
      status: "Completed"
    }

  ];

  localStorage.setItem("lightingActivities", JSON.stringify(activities));


  return (

    <div className="flex h-screen overflow-hidden">

      <Sidebar />


      {/* Main Content */}

      <div className="flex-1 ml-64 p-6 bg-gray-100 overflow-y-auto">


        {/* Header */}

        <div className="bg-white shadow rounded p-4 mb-6">

          <h1 className="text-2xl font-bold">

            Field Activities

          </h1>

          <p className="text-gray-500 mt-1">

            Track site visits, meetings, installation support and follow-ups

          </p>

        </div>



        {/* Activity Table */}

        <div className="bg-white shadow rounded p-4">


          <table className="w-full text-sm">


            <thead>

              <tr className="border-b">

                <th className="text-left p-2">Activity Type</th>

                <th className="text-left p-2">Client</th>

                <th className="text-left p-2">Assigned To</th>

                <th className="text-left p-2">Date</th>

                <th className="text-left p-2">Status</th>

              </tr>

            </thead>


            <tbody>

              {activities.map((item, index) => (

                <tr key={index} className="border-b hover:bg-gray-50">

                  <td className="p-2 font-medium">

                    {item.activity}

                  </td>

                  <td className="p-2">

                    {item.client}

                  </td>

                  <td className="p-2">

                    {item.assignedTo}

                  </td>

                  <td className="p-2">

                    {item.date}

                  </td>

                  <td className="p-2">

                    <span
                      className={`px-2 py-1 text-xs rounded text-white
                      ${
                        item.status === "Completed"
                          ? "bg-green-500"
                          : item.status === "Pending"
                          ? "bg-yellow-500"
                          : "bg-blue-500"
                      }`}
                    >

                      {item.status}

                    </span>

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