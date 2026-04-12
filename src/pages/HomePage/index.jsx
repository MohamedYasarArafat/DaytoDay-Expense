import { useNavigate } from "react-router-dom";
import logo from "../../assets/Images/daytoday.png";
// import illustration from "../../assets/Images/landingPage.jpg";
import registerIcon from "../../assets/Images/add-user.png";
import loginIcon from "../../assets/Images/key.png";

const HomePage = () => {
  const navigate = useNavigate();
  return (
    <>
      <div
        className="min-h-screen flex flex-col justify-center items-center 
                bg-gradient-to-b from-[#0f172a] via-[#1e293b] to-[#111827] 
                text-white px-6"
      >
        {/* Hero Section */}
        <div
          className="flex flex-col md:flex-row items-center 
                  max-w-5xl w-full mb-16 text-center md:text-left"
        >
          <img
            src={logo}
            alt="App Logo"
            className="w-24 h-24 mb-6 md:mb-0 md:mr-8 
                 drop-shadow-lg transition duration-500 
                 hover:scale-110"
          />

          <div>
            <h1 className="text-3xl md:text-5xl font-bold leading-tight">
              Take Control of Your Daily Expenses
            </h1>
            <p className="mt-4 text-gray-300 text-lg max-w-xl">
              Track spending effortlessly, save smarter, and stay financially
              organized.
            </p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <p className="text-lg font-semibold mb-10 text-gray-400">
            Get started now — whether you’re new or returning
          </p>

          <div className="flex flex-wrap justify-center gap-14">
            {/* Register Button */}
            <div
              onClick={() => navigate("/registration")}
              className="flex flex-col items-center cursor-pointer group"
            >
              <div
                className="w-36 h-36 rounded-full 
                     bg-gradient-to-br from-purple-500 to-blue-500
                     flex items-center justify-center text-5xl
                     shadow-lg
                     transition-all duration-500 ease-in-out
                     group-hover:scale-110
                     group-hover:shadow-purple-500/40
                     animate-pulse hover:animate-none"
              >
                <img
                  src={registerIcon}
                  alt="Register"
                  className="w-10 h-10"
                ></img>
              </div>
              <p className="mt-5 text-gray-400 group-hover:text-white transition">
                Register
              </p>
            </div>

            {/* Login Button */}
            <div
              onClick={() => navigate("/login")}
              className="flex flex-col items-center cursor-pointer group"
            >
              <div
                className="w-36 h-36 rounded-full 
                     bg-gradient-to-br from-pink-500 to-purple-600
                     flex items-center justify-center text-5xl
                     shadow-lg
                     transition-all duration-500 ease-in-out
                     group-hover:scale-110
                     group-hover:shadow-pink-500/40
                     animate-pulse hover:animate-none"
              >
                <img src={loginIcon} alt="Register" className="w-10 h-10"></img>
              </div>
              <p className="mt-5 text-gray-400 group-hover:text-white transition">
                Login
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HomePage;
