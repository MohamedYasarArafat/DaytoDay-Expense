import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useTransition } from "react";
import { categorySettingsAPI } from "../../Constants/apiServices";
import toast from "react-hot-toast";

const CategorySettings = () => {
  const [isPending, startTransition] = useTransition();
  const Onsubmit = (data) => {
    startTransition(async () => {
      const res = await categorySettingsAPI(data);
      if (res?.status === 200) {
        toast.success("Category settings saved successfully!");
        reset();
      } else {
        toast.error(
          res?.message || "Failed to save category settings. Please try again.",
        );
      }
    });
  };

  const schema = yup.object().shape({
    name: yup.string().required("Required"),
    color: yup.string().required("Required"),
    type: yup.string().required("Required"),
  });

  const {
    control,
    handleSubmit,
    reset,
    getValues,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      color: "",
      type: "income",
    },
    resolver: yupResolver(schema),
  });

  return (
    <form
      onSubmit={handleSubmit(Onsubmit)}
      className="p-6 mx-auto space-y-6 bg-[#151a28] rounded-lg shadow-md"
    >
      <h2 className="text-xl font-bold text-start">Category Settings</h2>

      {/* Name field */}
      <div className="flex flex-col items-start">
        <label className="block font-medium mb-2 text-left">Name*</label>
        <Controller
          control={control}
          name="name"
          render={({ field }) => (
            <input
              type="text"
              placeholder="Enter category name"
              {...field}
              className="w-[50%] px-4 py-2 border-b border-gray-700 rounded-lg focus:ring-2  focus:outline-none"
            />
          )}
        />
        {errors.name && (
          <span className="block text-red-500 text-sm text-left">
            {errors.name.message}
          </span>
        )}
      </div>

      {/* Color picker */}
      <div>
        <label className="block  font-medium mb-2 text-start">
          Pick Color*
        </label>
        <div className="flex items-center space-x-4">
          <Controller
            control={control}
            name="color"
            render={({ field }) => (
              <input
                type="color"
                {...field}
                className="w-10 h-10 border  border-gray-300 rounded-lg focus:ring-2  focus:outline-none"
              />
            )}
          />
          <span className="text-gray-700">{getValues("color")}</span>
        </div>
        {errors.color && (
          <span className="block text-red-500 text-sm text-left">
            {errors.color.message}
          </span>
        )}
      </div>

      <div className="flex space-x-6">
        <Controller
          control={control}
          name="type"
          render={({ field }) => (
            <>
              {/* Income Option */}
              <label
                className={`flex items-center space-x-2 cursor-pointer 
            ${field.value === "income" ? "text-green-600 font-semibold" : "text-gray-700"}`}
              >
                <input
                  type="radio"
                  {...field}
                  value="income"
                  checked={field.value === "income"}
                  className="hidden"
                />
                <span className="w-4 h-4 rounded-full border border-gray-400 flex items-center justify-center">
                  {field.value === "income" && (
                    <span className="w-2 h-2 bg-green-600 rounded-full"></span>
                  )}
                </span>
                <span className="text-white">Income</span>
              </label>

              {/* Expense Option */}
              <label
                className={`flex items-center space-x-2 cursor-pointer 
            ${field.value === "expense" ? "text-red-600 font-semibold" : "text-gray-700"}`}
              >
                <input
                  type="radio"
                  {...field}
                  value="expense"
                  checked={field.value === "expense"}
                  className="hidden"
                />
                <span className="w-4 h-4 rounded-full border border-gray-400 flex items-center justify-center">
                  {field.value === "expense" && (
                    <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                  )}
                </span>
                <span className="text-white">Expense</span>
              </label>
            </>
          )}
        />
        {errors.type && (
          <span className="block text-red-500 text-sm text-left">
            {errors.type.message}
          </span>
        )}
      </div>

      {/* Actions */}
      <div className="flex justify-start space-x-4">
        <button
          type="button"
          className="px-4 py-2 border rounded-md text-gray-100 hover:bg-gray-600"
          disabled={isPending}
          onClick={() => reset()}
        >
          Reset
        </button>
        <button
          type="submit"
          disabled={isPending}
          className="px-4 py-2 rounded-lg 
                     bg-gradient-to-r from-blue-500 to-purple-600 
                     font-semibold 
                     transition duration-300
                     hover:scale-[1.02] hover:shadow-lg"
        >
          Save
        </button>
      </div>
    </form>
  );
};

export default CategorySettings;
