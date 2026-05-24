import Navbar from "../components/Navbar";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}
      <Navbar />

      {/* Content */}
      <div className="px-10 py-8">

        {/* Heading */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Dashboard
          </h1>
          <p className="text-gray-500">
            Manage lost & found items efficiently
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h2 className="text-gray-500 text-sm">Total Items</h2>
            <p className="text-3xl font-bold text-blue-600 mt-2">12</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h2 className="text-gray-500 text-sm">Available</h2>
            <p className="text-3xl font-bold text-green-600 mt-2">8</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h2 className="text-gray-500 text-sm">Claimed</h2>
            <p className="text-3xl font-bold text-purple-600 mt-2">4</p>
          </div>

        </div>

        {/* Features Section */}
        <div className="grid md:grid-cols-2 gap-6">

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="font-semibold text-lg mb-2"> Report Items</h2>
            <p className="text-gray-600 text-sm">
              Found something? Report it easily so others can claim it.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="font-semibold text-lg mb-2"> Search Items</h2>
            <p className="text-gray-600 text-sm">
              Filter by location and category to find your lost item.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="font-semibold text-lg mb-2"> Claim Securely</h2>
            <p className="text-gray-600 text-sm">
              Submit proof to securely claim your item.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="font-semibold text-lg mb-2"> Control Room</h2>
            <p className="text-gray-600 text-sm">
              All items are handled centrally for better tracking.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}