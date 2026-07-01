import { NavLink } from "react-router";
import { LayoutGrid, Users, CreditCard, Folder, LineChart, Settings, LogOut, ChevronDown } from "lucide-react";
import heroImg from "../../assets/hero.png";

import { useNavigate } from "react-router";
import type { Dispatch, SetStateAction } from "react";
import useAuth from "../../hooks/useAuth";

type SidebarProps = {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
};

const Sidebar = ({ isOpen, setIsOpen }: SidebarProps) => {
  const navigate = useNavigate();
  const { logOut } = useAuth();

  const handleLogout = async () => {
    await logOut();
    navigate("/login");
  };

  const navItems = [
    { icon: LayoutGrid, path: "/dashboard", label: "Dashboard" },
    { icon: Users, path: "/dashboard/providers", label: "Service Providers" },
    { icon: Users, path: "/dashboard/users", label: "Users" },
    { icon: Folder, path: "/dashboard/categories", label: "Categories" },
    { icon: LineChart, path: "/dashboard/revenue", label: "Revenue" },
    { icon: CreditCard, path: "/dashboard/subscriptions", label: "Subscriptions" },
    { icon: Settings, path: "/dashboard/settings", label: "Settings" },
  ];

  return (
    <aside
      className={`fixed left-0 top-0 h-screen w-60 bg-black text-white flex flex-col z-50 transition-transform duration-300 transform ${
        isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      }`}
    >
      {/* Header / Logo */}
      <div className="px-6 pt-6 pb-3">
        <div className="text-2xl font-bold">Near Me</div>
        <div className="mt-3 border-t border-gray-700" />
      </div>

      {/* Navigation label */}
      <div className="px-6 mt-4 mb-2 text-sm text-gray-400">Navigation</div>

      {/* Navigation */}
      <nav className="flex-1 flex flex-col gap-2 px-3 overflow-y-auto pb-4">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/dashboard"}
            onClick={() => setIsOpen && setIsOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-3 rounded-md transition-all duration-150 ${
                isActive
                  ? "bg-white text-black shadow-[0_4px_12px_rgba(0,0,0,0.25)]"
                  : "text-gray-300 hover:bg-gray-800 hover:text-white"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <item.icon size={18} strokeWidth={isActive ? 2.5 : 1.8} />
                <span className={`text-sm font-medium`}>{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Bottom profile + logout */}
      <div className="px-4 pb-6 pt-3">
        <div className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-800 transition-colors">
          <div className="w-10 h-10 rounded-full bg-gray-600 overflow-hidden flex-shrink-0">
            <img src={heroImg} alt="avatar" className="w-full h-full object-cover" />
          </div>
          <div className="flex-1">
            <div className="text-sm font-semibold">Admin User</div>
            <div className="text-xs text-gray-400">Super Admin</div>
          </div>
          <ChevronDown size={18} className="text-gray-400" />
        </div>

        <div className="mt-3 px-3">
          <button
            onClick={handleLogout}
            className="w-full text-sm text-gray-300 hover:text-white text-left"
          >
            <div className="flex items-center gap-3">
              <LogOut size={18} />
              <span>Logout</span>
            </div>
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;