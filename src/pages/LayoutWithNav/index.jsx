import TopNav from "./topNavbar.jsx";
import SideMenu from "./sideMenu.jsx";
import { Outlet } from "react-router-dom";

const LayoutWithNav = () => {
  return (
    <div className="flex flex-col h-screen">
      {/* Top Navigation */}
      <TopNav />

      <div className="flex flex-1 overflow-hidden">
        {/* Side Menu - hidden on mobile */}
        <div className="hidden sm:block">
          <SideMenu />
        </div>

        {/* Page Content */}
        <main className="flex-1 p-4 bg-[#151a28] max-h-screen overflow-y-auto border border-gray-500">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default LayoutWithNav;
