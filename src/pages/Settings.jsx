import Sidebar from "../sidebar/Sidebar";

export default function Settings() {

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


  return (

    <div className="flex h-screen overflow-hidden">

      <Sidebar />


      {/* MAIN CONTENT */}

      <div className="flex-1 md:ml-64 p-6 bg-gray-100 overflow-y-auto">


        {/* WELCOME PANEL */}

        <div className="bg-blue-100 border border-blue-300 rounded p-4 mb-6">

          <h1 className="text-xl font-semibold text-blue-900">

            Welcome {role?.toUpperCase()}

          </h1>

          <p className="text-blue-700 text-sm">

            Manage CRM configuration and company settings

          </p>

        </div>


{/* COMPANY SETTINGS */}

<div className="bg-white shadow rounded p-6 mb-6">

  <h2 className="text-lg font-semibold mb-4">
    Company Information
  </h2>


  <div className="grid md:grid-cols-2 gap-6 text-gray-700">


    <div>
      <p className="text-sm text-gray-500">
        Company Name
      </p>

      <p className="font-medium">
        Arcot Lighting Solutions Pvt Ltd
      </p>
    </div>


    <div>
      <p className="text-sm text-gray-500">
        Support Email
      </p>

      <p className="font-medium">
        support@arcotlighting.com
      </p>
    </div>


    <div>
      <p className="text-sm text-gray-500">
        Contact Number
      </p>

      <p className="font-medium">
        +91 90000 00000
      </p>
    </div>


    <div>
      <p className="text-sm text-gray-500">
        Head Office
      </p>

      <p className="font-medium">
        Hyderabad, India
      </p>
    </div>


    <div>
      <p className="text-sm text-gray-500">
        Business Type
      </p>

      <p className="font-medium">
        LED Lighting Manufacturer & Distributor
      </p>
    </div>


    <div>
      <p className="text-sm text-gray-500">
        CRM Version
      </p>

      <p className="font-medium">
        Arcot Sales CRM v1.0
      </p>
    </div>


  </div>

</div>

        {/* USER ROLE SETTINGS */}

        <div className="bg-white shadow rounded p-6 mb-6">

          <h2 className="text-lg font-semibold mb-4">

            User Access Roles

          </h2>


          <ul className="space-y-2 text-gray-600">

            <li>Admin → Full CRM control</li>

            <li>Manager → Assign tasks & monitor team</li>

            <li>Employee → View assigned work only</li>

          </ul>

        </div>



        {/* PRODUCT CATEGORY SETTINGS */}

        <div className="bg-white shadow rounded p-6">

          <h2 className="text-lg font-semibold mb-4">

            Lighting Product Categories

          </h2>


          <ul className="list-disc ml-6 text-gray-600">

            <li>LED Street Lights</li>

            <li>Indoor Panel Lights</li>

            <li>Flood Lights</li>

            <li>Industrial High Bay Lights</li>

            <li>Outdoor Decorative Lighting</li>

          </ul>

        </div>


      </div>

    </div>

  );

}