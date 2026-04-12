import { useState } from "react";
import CategorySettings from "./category";
import MasterSettings from "./master";
import CategoryIcon from "../../assets/Images/category.png";
import MasterIcon from "../../assets/Images/settings.png";

export default function TabMenu() {
  const [activeTab, setActiveTab] = useState("category");

  const renderContent = () => {
    switch (activeTab) {
      case "category":
        return <CategorySettings />;
      case "master":
        return <MasterSettings />;
      default:
        return null;
    }
  };

  return (
    <div>
      {/* Tab Bar */}
      <div className="flex bg-transparent p-4 space-x-6 border-b border-gray-500">
        {tabs.map((tab) => (
          <button
            key={tab.name}
            onClick={() => setActiveTab(tab.name)}
            className={`flex items-center space-x-2 px-3 py-2 rounded-md transition
              ${activeTab === tab.name ? "bg-[#151a28] text-white border-b-2 border-white" : "text-white"}
            `}
          >
            <span className="material-icons">
              {tab.icon == "category" ? (
                <img src={CategoryIcon} className="w-6"></img>
              ) : (
                <img src={MasterIcon} className="w-6"></img>
              )}
            </span>
            <span>{tab.name}</span>
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="border-b border-gray-500 rounded-lg shadow-md">
        {renderContent()}
      </div>
    </div>
  );
}

const tabs = [
  { name: "category", icon: "category" },
  //   { name: "master", icon: "master" },
];
