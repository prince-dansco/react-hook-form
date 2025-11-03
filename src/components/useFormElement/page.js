import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";

export default function CompleteFormExample() {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    getValues,
    watch,
    formState: { errors, isDirty, isSubmitting },
    trigger,
    clearErrors,
    setError,
    unregister,
    control,
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      age: "",
    },
  });

  const [submitResult, setSubmitResult] = useState("");

  const onSubmit = (data) => {
    console.log("Form submitted:", data);
    setSubmitResult(JSON.stringify(data, null, 2));
    reset(); // Clear form after submission
  };

  const handleSetValue = () => {
    setValue("name", "John Doe");
  };

  const handleGetValues = () => {
    console.log("Current form values:", getValues());
  };

  const handleTriggerValidation = async () => {
    const isValid = await trigger(["name", "email"]);
    console.log("Validation result:", isValid);
  };

  const handleSetError = () => {
    setError("name", {
      type: "manual",
      message: "This name is invalid",
    });
  };

  const handleClearErrors = () => {
    clearErrors("name"); // Clear specific error
  };

  const handleUnregisterField = () => {
    unregister("age"); // Remove "age" field from form
  };

  const watchedName = watch("name"); // Watch the "name" field

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-6 rounded-lg shadow-md w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-4">React Hook Form Example</h2>

        {/* Name Input */}
        <div className="mb-4">
          <label htmlFor="name" className="block text-sm font-medium">
            Name
          </label>
          <input
            id="name"
            type="text"
            placeholder="Enter your name"
            {...register("name", { required: "Name is required" })}
            className={`w-full p-2 border ${
              errors.name ? "border-red-500" : "border-gray-300"
            } rounded`}
          />
          {errors.name && (
            <p className="text-red-500 text-sm">{errors.name.message}</p>
          )}
        </div>

        {/* Email Input */}
        <div className="mb-4">
          <label htmlFor="email" className="block text-sm font-medium">
            Email
          </label>
          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Invalid email format",
              },
            })}
            className={`w-full p-2 border ${
              errors.email ? "border-red-500" : "border-gray-300"
            } rounded`}
          />
          {errors.email && (
            <p className="text-red-500 text-sm">{errors.email.message}</p>
          )}
        </div>

        {/* Password Input */}
        <div className="mb-4">
          <label htmlFor="password" className="block text-sm font-medium">
            Password
          </label>
          <input
            id="password"
            type="password"
            placeholder="Enter your password"
            {...register("password", { required: "Password is required" })}
            className={`w-full p-2 border ${
              errors.password ? "border-red-500" : "border-gray-300"
            } rounded`}
          />
          {errors.password && (
            <p className="text-red-500 text-sm">{errors.password.message}</p>
          )}
        </div>

        {/* Age Input (Controlled Component) */}
        <div className="mb-4">
          <label htmlFor="age" className="block text-sm font-medium">
            Age
          </label>
          <Controller
            name="age"
            control={control}
            rules={{
              required: "Age is required",
              min: { value: 18, message: "You must be at least 18 years old" },
            }}
            render={({ field }) => (
              <input
                {...field}
                id="age"
                type="number"
                placeholder="Enter your age"
                className={`w-full p-2 border ${
                  errors.age ? "border-red-500" : "border-gray-300"
                } rounded`}
              />
            )}
          />
          {errors.age && (
            <p className="text-red-500 text-sm">{errors.age.message}</p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded w-full"
        >
          Submit
        </button>
      </form>

      <div className="mt-6 space-y-4 w-full max-w-md">
        <button
          onClick={handleSetValue}
          className="bg-green-500 text-white px-4 py-2 rounded w-full"
        >
          Set Name Value
        </button>
        <button
          onClick={handleGetValues}
          className="bg-purple-500 text-white px-4 py-2 rounded w-full"
        >
          Get Form Values
        </button>
        <button
          onClick={handleTriggerValidation}
          className="bg-yellow-500 text-white px-4 py-2 rounded w-full"
        >
          Trigger Validation
        </button>
        <button
          onClick={handleSetError}
          className="bg-red-500 text-white px-4 py-2 rounded w-full"
        >
          Set Error for Name
        </button>
        <button
          onClick={handleClearErrors}
          className="bg-indigo-500 text-white px-4 py-2 rounded w-full"
        >
          Clear Name Errors
        </button>
        <button
          onClick={handleUnregisterField}
          className="bg-pink-500 text-white px-4 py-2 rounded w-full"
        >
          Unregister Age Field
        </button>
      </div>

      {submitResult && (
        <pre className="mt-6 bg-gray-100 p-4 rounded shadow text-sm">
          {submitResult}
        </pre>
      )}

      <p className="mt-6 text-sm text-gray-700">
        Watched Name: <span className="font-bold">{watchedName || "N/A"}</span>
      </p>
    </div>
  );
}
