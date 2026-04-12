import { useState } from "react";
import MenuOpen from "../../assets/Images/menuOpen.png";
import MenuClose from "../../assets/Images/menuClose.png";
import TransactionIcon from "../../assets/Images/transaction.png";
import report from "../../assets/Images/report.png";
import { useNavigate } from "react-router-dom";
import SettingIcon from "../../assets/Images/settings.png";

const SideMenu = () => {
  const navigate = useNavigate();
  const [isExpanded, setIsExpanded] = useState(true);
  const [active, setActive] = useState("Dashboard"); // track active item

  const menuItems = [
    // { name: "Dashboard", icon: "d" },
    // { name: "User List", icon: "group" },
    { name: "Dashboard", icon: "dashboard" },
    { name: "Transactions", icon: "transactions" },
    { name: "Settings", icon: "settings" },
  ];

  return (
    <div
      className={`
    fixed md:relative
    bottom-0 md:bottom-auto
    left-0
    w-full md:h-screen
    bg-[#0f172a] border-t md:border-t-0
    shadow-lg
    flex md:flex-col
    justify-between
    transition-all duration-300
    ${isExpanded ? "md:w-64" : "md:w-20"}
  `}
    >
      {/* Top Section (Desktop Only) */}
      <div className="hidden md:flex justify-end p-3">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className=" p-2 rounded hover:bg-gray-700 transition"
        >
          <img
            // src={isExpanded ? MenuClose : MenuOpen}
            src={MenuClose}
            alt="Toggle"
            className="w-5"
          />
        </button>
      </div>

      {/* Menu Items */}
      <nav className="flex-1">
        <ul className="flex md:flex-col justify-around md:justify-start md:space-y-3 px-2 md:px-3 py-2 md:py-4">
          {menuItems.map((item) => (
            <li key={item.name} className="w-full">
              <button
                onClick={() => {
                  setActive(item.name);
                  navigate(
                    `/${
                      item.name.toLowerCase() === "transactions"
                        ? "transactionForm"
                        : item.name.toLowerCase()
                    }`,
                  );
                }}
                className={`
              flex items-center justify-center md:justify-start
              w-full px-3 py-2 rounded-lg
              transition-all duration-200
              ${
                active === item.name
                  ? "bg-gray-700 md:border-l-4 border-white"
                  : "text-gray-600 hover:bg-gray-700"
              }
            `}
              >
                {/* Icon */}
                <span className="w-6 h-6 flex items-center justify-center">
                  {item.icon === "transactions" ? (
                    <img src={TransactionIcon} className="w-5" />
                  ) : item.icon === "dashboard" ? (
                    <img src={report} className="w-5" />
                  ) : item.icon === "settings" ? (
                    <img src={SettingIcon} className="w-5" />
                  ) : null}
                </span>

                {/* Text (Desktop Only When Expanded) */}
                {isExpanded && (
                  <span className="ml-3 hidden md:inline">{item.name}</span>
                )}

                {/* Mobile Text (Below Icon Style Optional) */}
                <span className="text-xs mt-1 md:hidden">{item.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default SideMenu;
