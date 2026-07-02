import './App.css'

function App() {
  return (
    <div className="min-h-screen bg-slate-50 p-8 text-slate-800">
      {/* Header section */}
      <header className="mb-8 border-b border-slate-200 pb-4">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          CRM Dashboard
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Welcome back! Manage your client relationships and pipelines.
        </p>
      </header>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-xs border border-slate-200">
          <h3 className="text-sm font-medium text-slate-500">Total Contacts</h3>
          <p className="text-2xl font-semibold text-slate-900 mt-2">1,482</p>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-xs border border-slate-200">
          <h3 className="text-sm font-medium text-slate-500">Active Deals</h3>
          <p className="text-2xl font-semibold text-blue-600 mt-2">24</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-xs border border-slate-200">
          <h3 className="text-sm font-medium text-slate-500">Pipeline Value</h3>
          <p className="text-2xl font-semibold text-emerald-600 mt-2">$48,500</p>
        </div>
      </div>
    </div>
  )
}

export default App