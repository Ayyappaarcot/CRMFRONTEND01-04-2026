import Sidebar from "../sidebar/Sidebar";

export default function Customers() {

  /*
  ============================
  DEMO CUSTOMER DATA STORAGE
  ============================
  */

  let customers = JSON.parse(localStorage.getItem("customers")) || [

    {
      name: "Ravi Kumar",
      company: "Infosys",
      email: "ravi@gmail.com",
      status: "Active"
    },

    {
      name: "Anjali Sharma",
      company: "TCS",
      email: "anjali@gmail.com",
      status: "Pending"
    },

    {
      name: "Rahul Verma",
      company: "Wipro",
      email: "rahul@gmail.com",
      status: "Converted"
    }

  ];

  localStorage.setItem("customers", JSON.stringify(customers));


  return (

    <div className="flex h-screen overflow-hidden">

      <Sidebar />


      {/* Main Content */}

      <div className="flex-1 ml-64 p-6 bg-gray-100 overflow-y-auto">


        {/* Page Header */}

        <div className="bg-white shadow rounded p-4 mb-6">

          <h1 className="text-2xl font-bold">

            Customers

          </h1>

          <p className="text-gray-500 mt-1">

            View and manage customer information

          </p>

        </div>



        {/* Customers Table */}

        <div className="bg-white shadow rounded p-4">


          <table className="w-full text-sm">


            <thead>

              <tr className="border-b">

                <th className="text-left p-2">

                  Name

                </th>

                <th className="text-left p-2">

                  Company

                </th>

                <th className="text-left p-2">

                  Email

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

              {customers.map((customer, index) => (

                <tr key={index} className="border-b hover:bg-gray-50">

                  <td className="p-2">

                    {customer.name}

                  </td>

                  <td className="p-2">

                    {customer.company}

                  </td>

                  <td className="p-2">

                    {customer.email}

                  </td>

                  <td className="p-2">

                    <span className={`px-2 py-1 rounded text-white text-xs
                      ${
                        customer.status === "Active"
                          ? "bg-green-500"
                          : customer.status === "Pending"
                          ? "bg-yellow-500"
                          : "bg-blue-500"
                      }`}>

                      {customer.status}

                    </span>

                  </td>

                  <td className="p-2">

                    <button className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600">

                      Edit

                    </button>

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