export default function Dashboard() {
  return (
    <main className="min-h-screen bg-gray-50 scrollbar-none">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            JOHN'S DASHBOARD
          </h1>
          <p className="mt-2 text-gay-500">
            Projects Tracking Dashboard
          </p>
          <section>
            <h2 className="mb-4 text-xl font-semibold"> Overview</h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-xl  border bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-500">
                  Total Projects
                </p>
                <button className="bg-green-300 p-2 rounded-xl text-white font-semibold hover:scale-110 shadow-lg">View all</button>
                </div>
                

                <h2 className="mt-2 text-3xl font-bold">
                  24
                </h2>

                <p className="mt-2 text-sm text-green-600">
                  +12% from last month
                </p>
              </div>

              <div className="rounded-xl border bg-white p-6 shadow sm">
                <p className="text-sm text-gray-500">  Total Datasers</p>
                <p className="font-bold text-3xl mt-2"> 08</p>
                <p className="text-green-600 text-sm mt-2">+18% from last month</p>
              </div>

              <div className="rounded-xl border bg-white p-6 shadow sm">
                <p className="text-sm text-gray-500 "> Total clients</p>
                <p className="font-bold text-3xl mt-2"> 05</p>
                <p className="text-green-600 text-sm mt-2"> +2 more from last month</p>
              </div>

              <div className="rounded-xl border bg-white p-6 shadow sm">
                Card Four
              </div>
              <div className="rounded-xl border bg-white p-6 shadow sm">
                Card Five
              </div>
            </div>
          </section>
        </header>
      </div>
    </main>
  )
}