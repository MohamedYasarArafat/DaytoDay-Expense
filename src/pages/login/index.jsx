import { useNavigate } from "react-router-dom";
import logo from "../../assets/Images/daytoday.png"; // replace with your logo
// import successImage from "../../assets/Images/login.jpg";
// import ReCaptcha from "react-google-recaptcha";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useTransition } from "react";
import toast from "react-hot-toast";
import { loginUserAPI } from "../../Constants/apiServices";
import { useDispatch } from "react-redux";
import { jwtDecode } from "jwt-decode";
import { loginUser } from "../../reducers/userSlice";

function LoginPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [isPending, startTransition] = useTransition();

  const schema = yup.object().shape({
    email: yup
      .string()
      .nullable()
      .email("Invalid email format")
      .required("Required"),
    password: yup.string().required("Required").nullable(),
  });

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: yupResolver(schema),
  });

  const onSubmit = () => async (data) => {
    startTransition(async () => {
      const res = await loginUserAPI(data);
      if (res?.status === 200) {
        toast.success("Login successful!");
        const decoded = jwtDecode(res?.token);
        console.log(decoded);
        dispatch(
          loginUser({
            user_id: decoded.id,
            username: decoded.username,
            email: decoded.email,
            phone: decoded.phone,
            access_token: res?.token,
            role: decoded.role,
          }),
        );
        reset();
        navigate("/dashboard");
      } else {
        toast.error(res?.message || "Login failed. Please try again.");
      }
    });
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center 
                bg-gradient-to-b from-[#0f172a] to-[#111827] 
                text-white px-4"
    >
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-10">
          <img
            src={logo}
            alt="App Logo"
            className="w-20 h-20 mb-6 md:mb-0 md:mr-8 
                           drop-shadow-lg transition duration-500 
                           hover:scale-110"
          />

          <h1 className="text-3xl md:text-4xl font-bold">Welcome Back</h1>

          <p className="mt-3 text-gray-400 max-w-sm">
            Login to Day to Day Expenses Manager and continue tracking your
            finances.
          </p>
        </div>

        {/* Card */}
        <div
          className="bg-[#151a28] border border-gray-800 
                    rounded-2xl shadow-xl p-8"
        >
          <form className="space-y-6" onSubmit={handleSubmit(onSubmit())}>
            {/* Email */}
            <div>
              <label className="block mb-2 text-sm font-medium text-left">
                Email*
              </label>

              <Controller
                control={control}
                name="email"
                render={({ field }) => (
                  <input
                    {...field}
                    type="email"
                    placeholder="Enter your email"
                    className="w-full px-4 py-3 rounded-lg 
                           bg-[#0f172a] border border-gray-700 
                           focus:ring-2 focus:ring-blue-500 
                           focus:outline-none transition"
                  />
                )}
              />

              {errors.email && (
                <span className="text-red-500 text-sm flex justify-start">
                  {errors.email.message}
                </span>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block mb-2 text-sm font-medium text-left">
                Password*
              </label>

              <Controller
                control={control}
                name="password"
                render={({ field }) => (
                  <input
                    {...field}
                    type="password"
                    placeholder="Enter your password"
                    className="w-full px-4 py-3 rounded-lg 
                           bg-[#0f172a] border border-gray-700 
                           focus:ring-2 focus:ring-blue-500 
                           focus:outline-none transition"
                  />
                )}
              />

              {errors.password && (
                <span className="text-red-500 text-sm flex justify-start">
                  {errors.password.message}
                </span>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isPending}
              className="w-full py-3 rounded-lg 
                     bg-gradient-to-r from-blue-500 to-purple-600 
                     font-semibold 
                     transition duration-300
                     hover:scale-[1.02] hover:shadow-lg"
            >
              🔑 Login
            </button>
          </form>

          {/* Register Redirect */}
          <p className="text-center mt-6 text-gray-400">
            New here?{" "}
            <button
              onClick={() => navigate("/registration")}
              className="text-blue-400 font-semibold hover:underline"
            >
              Create an account
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
