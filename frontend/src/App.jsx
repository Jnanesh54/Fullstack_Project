import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Users from "./pages/Users";
import Products from "./pages/Products";
import Orders from "./pages/Orders";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-100 text-slate-900">
        <header className="border-b border-slate-200 bg-white/90 backdrop-blur-sm shadow-sm">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-4">
            <Link to="/" className="text-xl font-semibold text-slate-900">
              Full Stack Admin
            </Link>
            <nav className="flex flex-wrap gap-2 text-sm font-medium text-slate-600">
              <Link className="rounded-full px-4 py-2 transition hover:bg-slate-100 hover:text-slate-900" to="/">
                Users
              </Link>
              <Link className="rounded-full px-4 py-2 transition hover:bg-slate-100 hover:text-slate-900" to="/products">
                Products
              </Link>
              <Link className="rounded-full px-4 py-2 transition hover:bg-slate-100 hover:text-slate-900" to="/orders">
                Orders
              </Link>
            </nav>
          </div>
        </header>

        <main className="mx-auto max-w-6xl px-6 py-8">
          <Routes>
            <Route path="/products" element={<Products />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/" element={<Users />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;