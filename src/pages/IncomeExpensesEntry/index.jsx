import { yupResolver } from "@hookform/resolvers/yup";
import axios from "axios";
import React, { useState, useEffect, useTransition } from "react";
import { Controller, useForm } from "react-hook-form";
import * as yup from "yup";
import { apiUrls } from "../../Constants/apiURL";
import { addExpenses, getCategoriesAPI } from "../../Constants/apiServices";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";

function TransactionForm() {
  const user = useSelector((state) => state.user);
  const [type, setType] = useState("income"); // "income" or "expense"
  const [categories, setCategories] = useState({
    income: [],
    expense: [],
  });
  const [isPending, startTransition] = useTransition();
  const schema = yup.object().shape({
    category_id: yup.string().required("Required").nullable(),
    title: yup.string().required("Required").nullable(),
    amount: yup
      .number()
      .required("Required") // ensures it's not empty
      .typeError("Amount must be a number") // catches non-numeric input
      .moreThan(0, "Amount must be greater than 0") // strictly > 0
      .nullable(),
    description: yup.string().nullable(),
    type: yup.string().required("Required").nullable(),
  });

  const {
    control,
    handleSubmit,
    reset,
    getValues,
    formState: { errors },
  } = useForm({
    defaultValues: {
      category_id: "",
      title: "",
      amount: "",
      description: "",
      type: "income",
    },
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    fetchCategories();
  }, [type]);

  console.log("Current categories:", errors);

  async function fetchCategories() {
    const res = await getCategoriesAPI(
      `settings${apiUrls?.getCategories}?type=${type}&page=1&pageSize=10`,
    );
    if (res?.status === 200) {
      const data = res?.data || [];
      console.log("Fetched categories:", data);
      setCategories((prev) => ({ ...prev, [type]: data }));
    } else {
      toast.error(
        res?.message || "Failed to load categories. Please try again.",
      );
    }
  }

  const onSubmit = (data) => {
    startTransition(async () => {
      const res = await addExpenses({
        ...data,
        id: 0,
        user_id: user?.user_id,
        type: type,
      });
      if (res?.status === 200) {
        toast.success("Expense added successfully!");
        reset();
      } else {
        toast.error(res?.message || "Failed to add expense. Please try again.");
      }
    });
  };

  return (
    <div className="min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold ">
            {type === "income" ? "Add Income (Credit)" : "Add Expense (Debit)"}
          </h2>
          <p className="mt-3 max-w-md mx-auto">
            Log your {type} details to keep track of your finances.
          </p>
        </div>

        {/* Toggle (Segment Style) */}
        <div className="flex justify-center mb-8">
          <div className="relative flex bg-gray-200 rounded-full p-1 shadow-inner w-64">
            {/* Sliding Gradient Background */}
            <div
              className={`absolute top-1 bottom-1 w-1/2 rounded-full 
      bg-gradient-to-r from-blue-500 to-purple-600
      transition-all duration-500 ease-in-out
      ${type === "income" ? "left-1" : "left-1/2"}`}
            />

            {/* Income Button */}
            <button
              onClick={() => setType("income")}
              className={`relative z-10 w-1/2 py-2 text-sm font-medium rounded-full transition-colors duration-300
        ${type === "income" ? "text-white" : "text-gray-700"}`}
            >
              Income
            </button>

            {/* Expense Button */}
            <button
              onClick={() => setType("expense")}
              className={`relative z-10 w-1/2 py-2 text-sm font-medium rounded-full transition-colors duration-300
        ${type === "expense" ? "text-white" : "text-gray-700"}`}
            >
              Expense
            </button>
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-[#151a28] border border-gray-800 rounded-2xl shadow-xl p-8">
          <form className="space-y-8" onSubmit={handleSubmit(onSubmit)}>
            {/* Two Column Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Left Column */}
              <div className="space-y-6">
                {/* Category */}
                <div>
                  <Controller
                    name="category_id"
                    control={control}
                    render={({ field }) => (
                      <div>
                        <label className="block text-sm font-medium mb-2 text-left">
                          Category*
                        </label>
                        <select
                          {...field}
                          className="w-full px-4 py-3 rounded-lg border-b border-gray-700
                   focus:ring-2 focus:outline-none transition"
                        >
                          <option value="">Select category</option>
                          {categories[type]?.map((cat) => (
                            <option key={cat.id} value={cat.id}>
                              {cat.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}
                  />
                  {errors.category_id && (
                    <span className="block text-red-500 text-sm text-left">
                      {errors.category_id.message}
                    </span>
                  )}
                </div>

                {/* Text */}
                <div>
                  <label className="block text-sm font-medium mb-2 text-left">
                    Title*
                  </label>
                  <Controller
                    control={control}
                    name="title"
                    render={({ field }) => (
                      <input
                        type="text"
                        placeholder="Enter title"
                        {...field}
                        className="w-full px-4 py-3 rounded-lg border-b border-gray-700
                           focus:ring-2  focus:outline-none transition"
                      />
                    )}
                  />
                  {errors.title && (
                    <span className="block text-red-500 text-sm text-left">
                      {errors.title.message}
                    </span>
                  )}
                </div>

                {/* Amount */}
                <div>
                  <label className="block text-sm font-medium mb-2 text-left">
                    Amount
                  </label>
                  <Controller
                    control={control}
                    name="amount"
                    render={({ field }) => (
                      <input
                        type="number"
                        placeholder="Enter amount"
                        {...field}
                        className="w-full px-4 py-3 rounded-lg border-b border-gray-700
                           focus:ring-2  focus:outline-none transition"
                      />
                    )}
                  />
                  {errors.amount && (
                    <span className="block text-red-500 text-sm text-left">
                      {errors.amount.message}
                    </span>
                  )}
                </div>
              </div>

              {/* Right Column */}
              <div className="flex flex-col">
                <label className="block text-sm font-medium mb-2 text-left">
                  Description
                </label>
                <Controller
                  control={control}
                  name="description"
                  render={({ field }) => (
                    <textarea
                      type="text"
                      placeholder="Enter description"
                      {...field}
                      className="flex-grow min-h-[200px] px-4 py-3 rounded-lg
                         border border-gray-300
                         focus:ring-2  
                         focus:outline-none transition resize-none"
                    />
                  )}
                />
                {errors.description && (
                  <span className="block text-red-500 text-sm text-left">
                    {errors.description.message}
                  </span>
                )}
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                className="w-full py-3 rounded-lg 
                     bg-gradient-to-r from-blue-500 to-purple-600 
                     font-semibold 
                     transition duration-300
                     hover:scale-[1.02] hover:shadow-lg"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default TransactionForm;
