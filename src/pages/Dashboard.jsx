import Sidebar from "../sidebar/Sidebar";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";


export default function Dashboard() {

  const role = localStorage.getItem("role");


  /*
  ===============================
  SAFE DEMO DATA INITIALIZATION
  ===============================
  */

  let data = JSON.parse(localStorage.getItem("crmData")) || {};

  data = {

    customers: data.customers || 120,

    deals: data.deals || 45,

    tasks: data.tasks || 18,


    monthlySales: data.monthlySales || [

      { name: "Jan", sales: 30 },
      { name: "Feb", sales: 50 },
      { name: "Mar", sales: 40 },
      { name: "Apr", sales: 70 },
      { name: "May", sales: 60 }

    ],


    recentCustomers: data.recentCustomers || [

      { name: "Ravi Kumar", company: "Infosys", status: "Active" },

      { name: "Anjali Sharma", company: "TCS", status: "Pending" },

      { name: "Rahul Verma", company: "Wipro", status: "Converted" }

    ],


    meetings: data.meetings || [

      "Client call at 11:00 AM",

      "Sales review meeting",

      "Deal follow-up discussion"

    ],


    pipeline: data.pipeline || {

      newLeads: 20,

      qualified: 15,

      proposal: 7,

      closed: 3

    }

  };


  localStorage.setItem("crmData", JSON.stringify(data));


  /*
  ===============================
  UI START
  ===============================
  */

  return (

    // <div className="flex flex-col md:flex-row min-h-screen">
    <div className="flex h-screen overflow-hidden">

      <Sidebar />


      {/* <div className="flex-1 p-6 bg-gray-100"> */}
      <div className="flex-1 ml-64 p-6 bg-gray-100 overflow-y-auto">


        {/* Welcome Banner */}

        <div className="bg-blue-100 border border-blue-300 rounded p-4 mb-6">

          <h1 className="text-xl font-semibold text-blue-900">

            Welcome {role?.toUpperCase()}

          </h1>

          <p className="text-blue-700 text-sm">

            Here is your CRM dashboard overview

          </p>

        </div>



        {/* Dashboard Cards */}

        <div className="grid md:grid-cols-3 gap-6 mb-6">


          <Card title="Total Customers" value={data.customers} />

          <Card title="Active Deals" value={data.deals} />

          <Card title="Pending Tasks" value={data.tasks} />


        </div>



        {/* Chart + Meetings Section */}

        <div className="grid md:grid-cols-2 gap-6 mb-6">


          {/* Chart */}

          <div className="bg-white shadow rounded p-4">

            <h2 className="font-semibold mb-4">

              Monthly Sales Report

            </h2>


            <ResponsiveContainer width="100%" height={250}>

              <BarChart data={data.monthlySales}>

                <XAxis dataKey="name" />

                <YAxis />

                <Tooltip />

                <Bar dataKey="sales" fill="#2563eb" />

              </BarChart>

            </ResponsiveContainer>

          </div>



          {/* Meetings Widget */}

          <div className="bg-white shadow rounded p-4">

            <h2 className="font-semibold mb-4">

              Upcoming Meetings

            </h2>


            <ul className="space-y-2 text-gray-600">

              {data.meetings.map((meeting, index) => (

                <li key={index}>📅 {meeting}</li>

              ))}

            </ul>

          </div>


        </div>



        {/* Pipeline Section (Admin + Manager Only) */}

        {(role === "admin" || role === "manager") && (

          <div className="bg-white shadow rounded p-4 mb-6">

            <h2 className="font-semibold mb-4">

              Deal Pipeline Status

            </h2>


            <Pipeline label="New Leads" value={data.pipeline.newLeads} />

            <Pipeline label="Qualified" value={data.pipeline.qualified} />

            <Pipeline label="Proposal Sent" value={data.pipeline.proposal} />

            <Pipeline label="Closed Deals" value={data.pipeline.closed} />


          </div>

        )}



        {/* Recent Customers Table */}

        {(role === "admin" || role === "manager") && (

          <div className="bg-white shadow rounded p-4">

            <h2 className="font-semibold mb-4">

              Recent Customers

            </h2>


            <table className="w-full text-sm">

              <thead>

                <tr className="border-b">

                  <th className="text-left p-2">Name</th>

                  <th className="text-left p-2">Company</th>

                  <th className="text-left p-2">Status</th>

                </tr>

              </thead>


              <tbody>

                {data.recentCustomers.map((customer, index) => (

                  <tr key={index} className="border-b">

                    <td className="p-2">{customer.name}</td>

                    <td className="p-2">{customer.company}</td>

                    <td className="p-2">{customer.status}</td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}


      </div>

    </div>

  );

}



/*
===============================
Reusable Components
===============================
*/


function Card({ title, value }) {

  return (

    <div className="bg-white shadow rounded p-4">

      <p className="text-gray-500">{title}</p>

      <h2 className="text-2xl font-bold">{value}</h2>

    </div>

  );

}



function Pipeline({ label, value }) {

  return (

    <div className="mb-3">


      <div className="flex justify-between text-sm mb-1">

        <span>{label}</span>

        <span>{value}</span>

      </div>


      <div className="w-full bg-gray-200 rounded h-2">

        <div

          className="bg-blue-500 h-2 rounded"

          style={{ width: `${value * 4}%` }}

        />

      </div>

    </div>

  );

}