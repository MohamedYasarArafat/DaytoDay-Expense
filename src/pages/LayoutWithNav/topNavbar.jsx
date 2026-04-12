import { useState } from "react";
import logo from "../../assets/Images/daytoday.png";
import menuIcon from "../../assets/Images/menu-bar.png";
import TransactionIcon from "../../assets/Images/transaction.png";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { persistor } from "../../store/store";
import { logoutUser } from "../../reducers/userSlice";

const TopNav = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const user = useSelector((state) => state.user);

  const menuItems = [
    { name: "UserName", icon: "name" },
    { name: "Transaction", icon: "transaction" },
    { name: "Logout", icon: "Logout" },
  ];

  const handleLogout = () => {
    dispatch(logoutUser());
    persistor.purge();
    sessionStorage.clear();
    navigate("/login");
  };

  return (
    <>
      {/* Top Nav Bar */}
      <header className="w-full bg-[#0f172a] shadow-md ">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          {/* Left Section - Logo */}
          <div className="flex items-center space-x-3">
            <img src={logo} alt="App Logo" className="w-9 h-9" />
            <span className="text-lg md:text-xl font-semibold tracking-wide">
              Day to Day Expenses
            </span>
          </div>

          {/* Right Section */}
          <div className="flex items-center space-x-4">
            {/* Desktop User Section */}
            <div className="hidden sm:flex items-center space-x-4">
              <div className="flex items-center space-x-2 bg-[#111c3d] px-3 py-1.5 rounded-lg">
                <span className="text-sm">👤</span>
                <span className="font-medium text-sm">
                  {user?.username || ""}
                </span>
              </div>

              <button
                onClick={handleLogout}
                className="px-4 py-2 text-sm bg-red-500 
                     hover:bg-red-600 
                     rounded-lg transition duration-200"
              >
                Logout
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="sm:hidden p-2 rounded-md hover:bg-[#111c3d] transition"
              onClick={() => setIsMenuOpen(true)}
            >
              <img src={menuIcon} alt="Menu" className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Sidebar Drawer */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 flex">
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setIsMenuOpen(false)}
          />

          {/* Sidebar */}
          <div
            className="relative bg-white w-72 h-full shadow-xl 
                    transform transition-transform duration-300"
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between p-4 border-b">
              <span className="font-semibold text-lg">Menu</span>
              <button
                onClick={() => setIsMenuOpen(false)}
                className="p-2 rounded hover:bg-gray-100 transition"
              >
                ✕
              </button>
            </div>

            {/* Menu Items */}
            <ul className="flex flex-col p-4 space-y-2">
              {menuItems.map((item) => (
                <li key={item.name}>
                  <button
                    className="flex items-center w-full px-4 py-2 
                         rounded-lg hover:bg-gray-100 
                         transition text-gray-700"
                  >
                    <img src={TransactionIcon} className="w-5 mr-3" />
                    <span className="font-medium">{item.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
};

export default TopNav;
