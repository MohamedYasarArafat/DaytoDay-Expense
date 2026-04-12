import { useNavigate } from "react-router-dom";
import logo from "../../assets/Images/daytoday.png";
import Registration from "../../assets/Images/registration.jpg";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useMemo } from "react";
import { useTransition } from "react";
import { signUpUser } from "../../Constants/apiServices";
import toast from "react-hot-toast";

function RegistrationPage() {
  const navigate = useNavigate();
  const [isPending, startTransition] = useTransition();

  const schema = yup.object().shape({
    name: yup.string().required("Required").nullable(),
    email: yup
      .string()
      .nullable()
      .email("Invalid email format")
      .required("Required"),
    phone: yup
      .string()
      .required("Required")
      .min(7, "Invalid phone number")
      .nullable(),
    password: yup.string().required("Required").nullable(),
    confirmPassword: yup
      .string()
      .oneOf([yup.ref("password")], "Passwords must match")
      .required("Required")
      .nullable(),
  });

  const {
    control,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
    },
    resolver: yupResolver(schema),
  });

  const onSubmit = () => async (data) => {
    startTransition(async () => {
      const res = await signUpUser(data);
      console.log(res);
      if (res?.status === 200) {
        toast.success("Registration successful!");
        reset();
        navigate("/login");
      } else {
        toast.error(res?.message || "Registration failed. Please try again.");
      }
    });
  };

  const values = watch([
    "name",
    "email",
    "phone",
    "password",
    "confirmPassword",
  ]);

  const progress = useMemo(() => {
    const totalFields = values.length;
    const filled = values.filter((val) => val && val.trim() !== "").length;
    return Math.round((filled / totalFields) * 100);
  }, [values]);

  // Decide color based on percentage
  const progressColor = useMemo(() => {
    if (progress < 40) return "bg-red-500";
    if (progress < 80) return "bg-yellow-500";
    return "bg-green-600";
  }, [progress]);

  return (
    <div
      className="min-h-screen flex items-center justify-center 
                bg-gradient-to-b from-[#0f172a] to-[#111827] 
                px-4 py-10 text-white"
    >
      <div className="w-full max-w-3xl">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-10">
          <img
            src={logo}
            alt="App Logo"
            className="w-24 h-24 mb-6 md:mb-0 md:mr-8 
                           drop-shadow-lg transition duration-500 
                           hover:scale-110"
          />

          <h1 className="text-3xl md:text-4xl font-bold">
            Create Your Account
          </h1>

          <p className="mt-3 text-gray-400 max-w-md">
            Join Day to Day Expenses Manager and start tracking your finances
            with ease.
          </p>
        </div>

        {/* Card */}
        <div
          className="bg-[#151a28] border border-gray-800 
                    rounded-2xl shadow-xl p-8"
        >
          <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
            {/* Name + Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name */}
              <div>
                <label className="block mb-2 text-sm font-medium text-left">
                  Full Name*
                </label>
                <Controller
                  control={control}
                  name="name"
                  render={({ field }) => (
                    <input
                      {...field}
                      type="text"
                      placeholder="Enter your full name"
                      className="w-full px-4 py-3 rounded-lg bg-[#0f172a] 
                             border border-gray-700 
                             focus:ring-2 focus:ring-blue-500 
                             focus:outline-none transition"
                    />
                  )}
                />
                {errors.name && (
                  <span className="text-red-500 text-sm text-left flex justify-start">
                    {errors.name.message}
                  </span>
                )}
              </div>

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
                      className="w-full px-4 py-3 rounded-lg bg-[#0f172a] 
                             border border-gray-700 
                             focus:ring-2 focus:ring-blue-500 
                             focus:outline-none transition"
                    />
                  )}
                />
                {errors.email && (
                  <span className="text-red-500 text-sm text-left flex justify-start">
                    {errors.email.message}
                  </span>
                )}
              </div>
            </div>

            {/* Phone + Password */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block mb-2 text-sm font-medium text-left">
                  Phone*
                </label>
                <Controller
                  control={control}
                  name="phone"
                  render={({ field }) => (
                    <input
                      {...field}
                      type="text"
                      placeholder="Enter your phone number"
                      className="w-full px-4 py-3 rounded-lg bg-[#0f172a] 
                             border border-gray-700 
                             focus:ring-2 focus:ring-blue-500 
                             focus:outline-none transition"
                    />
                  )}
                />
                {errors.phone && (
                  <span className="text-red-500 text-sm text-left flex justify-start">
                    {errors.phone.message}
                  </span>
                )}
              </div>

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
                      className="w-full px-4 py-3 rounded-lg bg-[#0f172a] 
                             border border-gray-700 
                             focus:ring-2 focus:ring-blue-500 
                             focus:outline-none transition"
                    />
                  )}
                />
                {errors.password && (
                  <span className="text-red-500 text-sm text-left flex justify-start">
                    {errors.password.message}
                  </span>
                )}
              </div>
            </div>

            {/* Confirm + Progress */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
              <div>
                <label className="block mb-2 text-sm font-medium text-left">
                  Confirm Password*
                </label>
                <Controller
                  control={control}
                  name="confirmPassword"
                  render={({ field }) => (
                    <input
                      {...field}
                      type="password"
                      placeholder="Confirm your password"
                      className="w-full px-4 py-3 rounded-lg bg-[#0f172a] 
                             border border-gray-700 
                             focus:ring-2 focus:ring-blue-500 
                             focus:outline-none transition"
                    />
                  )}
                />
                {errors.confirmPassword && (
                  <span className="text-red-500 text-sm text-left flex justify-start">
                    {errors.confirmPassword.message}
                  </span>
                )}
              </div>

              {/* Progress */}
              <div>
                <div className="w-full bg-gray-800 rounded-full h-3 mb-2">
                  <div
                    className={`${progressColor} h-3 rounded-full transition-all duration-300`}
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="text-sm text-gray-400 text-right">
                  {progress}% completed
                </p>
              </div>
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
              🚀 Register
            </button>
          </form>

          {/* Login Redirect */}
          <p className="text-center mt-6 text-gray-400">
            Already have an account?{" "}
            <button
              onClick={() => navigate("/login")}
              className="text-blue-400 font-semibold hover:underline"
            >
              Login here
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default RegistrationPage;
