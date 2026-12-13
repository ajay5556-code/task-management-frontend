import { ListTodo, LogOut, UserCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    window.location.href = '/login';
  };

  return (
    <nav className="border-b border-slate-200 bg-white px-6 py-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between">

        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-blue-600 p-2 text-white">
            <ListTodo size={24} />
          </div>

          <span className="text-xl font-bold text-slate-800">
            Task Manager
          </span>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden items-center gap-2 text-slate-600 sm:flex">
            <UserCircle size={22} />
            <span className="text-sm">My Account</span>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-lg bg-red-50 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-100"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;