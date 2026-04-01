import Sidebar from "../sidebar/Sidebar";

export default function Deals() {

  /*
  ============================
  LIGHTING DEALS DEMO DATA
  ============================
  */

  let deals = JSON.parse(localStorage.getItem("lightingDeals")) || [

    {
      client: "Sri Lakshmi Constructions",
      product: "LED Street Lights - 50 Units",
      value: "₹1,25,000",
      stage: "Quotation Sent"
    },

    {
      client: "Sunrise Electricals",
      product: "Panel Lights - 120 Units",
      value: "₹85,000",
      stage: "Negotiation"
    },

    {
      client: "Green City Builders",
      product: "Flood Lights - 35 Units",
      value: "₹2,40,000",
      stage: "Confirmed"
    },

    {
      client: "Metro Infra Projects",
      product: "High Mast Lights - 8 Units",
      value: "₹4,60,000",
      stage: "Delivered"
    }

  ];

  localStorage.setItem("lightingDeals", JSON.stringify(deals));


  return (

    <div className="flex h-screen overflow-hidden">

      <Sidebar />


      {/* Main Content */}

      <div className="flex-1 ml-64 p-6 bg-gray-100 overflow-y-auto">


        {/* Header */}

        <div className="bg-white shadow rounded p-4 mb-6">

          <h1 className="text-2xl font-bold">

            Lighting Sales Deals

          </h1>

          <p className="text-gray-500 mt-1">

            Track quotations and lighting product sales pipeline

          </p>

        </div>



        {/* Deals Table */}

        <div className="bg-white shadow rounded p-4">


          <table className="w-full text-sm">


            <thead>

              <tr className="border-b">

                <th className="text-left p-2">

                  Client Name

                </th>

                <th className="text-left p-2">

                  Product Details

                </th>

                <th className="text-left p-2">

                  Deal Value

                </th>

                <th className="text-left p-2">

                  Stage

                </th>

                <th className="text-left p-2">

                  Action

                </th>

              </tr>

            </thead>


            <tbody>

              {deals.map((deal, index) => (

                <tr key={index} className="border-b hover:bg-gray-50">

                  <td className="p-2">

                    {deal.client}

                  </td>

                  <td className="p-2">

                    {deal.product}

                  </td>

                  <td className="p-2 font-medium">

                    {deal.value}

                  </td>

                  <td className="p-2">

                    <span
                      className={`px-2 py-1 text-xs rounded text-white
                      ${
                        deal.stage === "Quotation Sent"
                          ? "bg-yellow-500"
                          : deal.stage === "Negotiation"
                          ? "bg-blue-500"
                          : deal.stage === "Confirmed"
                          ? "bg-green-500"
                          : "bg-gray-600"
                      }`}
                    >

                      {deal.stage}

                    </span>

                  </td>

                  <td className="p-2">

                    <button className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600">

                      View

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