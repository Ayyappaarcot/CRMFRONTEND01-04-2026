import Sidebar from "../sidebar/Sidebar";

export default function Reports() {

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
  DEMO REPORT DATA
  ============================
  */

  const reportData =
    JSON.parse(localStorage.getItem("reportData")) || {

      totalSales: "₹12,50,000",

      monthlyTarget: 1500000,

      achieved: 1250000,

      topCustomers: [

        "Sri Lakshmi Constructions",
        "Metro Infra Projects",
        "Green City Builders"

      ],

      employeePerformance: [

        { name: "Ravi Kumar", deals: 8 },

        { name: "Anjali Sharma", deals: 6 },

        { name: "Rahul Verma", deals: 4 }

      ]

    };


  localStorage.setItem(
    "reportData",
    JSON.stringify(reportData)
  );


  /*
  ============================
  TARGET %
  ============================
  */

  const targetPercent =
    (reportData.achieved /
      reportData.monthlyTarget) *
    100;



  return (

    <div className="flex h-screen overflow-hidden">

      <Sidebar />


      {/* MAIN CONTENT */}

      <div className="flex-1 ml-64 p-6 bg-gray-100 overflow-y-auto">


        {/* HEADER */}

        <div className="bg-white shadow rounded p-4 mb-6">

          <h1 className="text-2xl font-bold">

            Sales Reports Dashboard

          </h1>

          <p className="text-gray-500">

            Monitor lighting product sales performance and team activity

          </p>

        </div>



        {/* SALES SUMMARY */}

        <div className="grid md:grid-cols-3 gap-6 mb-6">


          <div className="bg-white shadow rounded p-4">

            <p className="text-gray-500">

              Total Sales

            </p>

            <h2 className="text-2xl font-bold">

              {reportData.totalSales}

            </h2>

          </div>



          <div className="bg-white shadow rounded p-4">

            <p className="text-gray-500">

              Monthly Target

            </p>

            <h2 className="text-2xl font-bold">

              ₹15,00,000

            </h2>

          </div>



          <div className="bg-white shadow rounded p-4">

            <p className="text-gray-500">

              Target Achievement

            </p>

            <h2 className="text-2xl font-bold">

              {targetPercent.toFixed(1)}%

            </h2>

          </div>

        </div>



        {/* TARGET PROGRESS BAR */}

        <div className="bg-white shadow rounded p-4 mb-6">

          <h2 className="font-semibold mb-4">

            Monthly Sales Progress

          </h2>


          <div className="w-full bg-gray-200 rounded h-5">

            <div
              className="bg-green-500 h-5 rounded"
              style={{
                width: `${targetPercent}%`
              }}
            ></div>

          </div>

        </div>



        {/* TOP CUSTOMERS */}

        <div className="bg-white shadow rounded p-4 mb-6">

          <h2 className="font-semibold mb-4">

            Top Lighting Project Customers

          </h2>


          <ul className="list-disc ml-6 text-gray-700">

            {reportData.topCustomers.map(
              (customer, index) => (

                <li key={index}>

                  {customer}

                </li>

              )
            )}

          </ul>

        </div>



        {/* EMPLOYEE PERFORMANCE */}

        <div className="bg-white shadow rounded p-4">

          <h2 className="font-semibold mb-4">

            Employee Deal Performance

          </h2>


          <table className="w-full text-sm">


            <thead>

              <tr className="border-b">

                <th className="text-left p-2">

                  Employee

                </th>

                <th className="text-left p-2">

                  Deals Closed

                </th>

              </tr>

            </thead>


            <tbody>

              {reportData.employeePerformance.map(
                (emp, index) => (

                  <tr
                    key={index}
                    className="border-b hover:bg-gray-50"
                  >

                    <td className="p-2">

                      {emp.name}

                    </td>

                    <td className="p-2">

                      {emp.deals}

                    </td>

                  </tr>

                )
              )}

            </tbody>

          </table>

        </div>


      </div>

    </div>

  );

}