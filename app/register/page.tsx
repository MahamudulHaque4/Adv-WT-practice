"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import axios from "axios";

import { registerSchema } from "@/lib/validation";

type RegisterForm = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export default function RegisterPage() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [message, setMessage] = useState("");

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<RegisterForm>();

  const onSubmit = async (data: RegisterForm) => {
    setMessage("");

    // Zod validation
    const result = registerSchema.safeParse(data);

    if (!result.success) {
      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof RegisterForm;

        setError(field, {
          type: "zod",
          message: issue.message,
        });
      });

      return;
    }

    try {
      // Send data to Register API
      const response = await axios.post(
        "/api/register",
        result.data
      );

      // Registration successful
      if (response.data.success) {
        setMessage("Registration successful!");

        // Go to login page
        setTimeout(() => {
          router.push("/login");
        }, 1000);

        return;
      }

      setMessage(response.data.message);

    } catch (error) {
      console.error(error);

      if (axios.isAxiosError(error)) {
        setMessage(
          error.response?.data?.message ||
          "Registration failed. Please try again."
        );
      } else {
        setMessage("Registration failed. Please try again.");
      }
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6 py-12">

      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-8 shadow-lg sm:p-12">

        {/* Heading */}
        <div className="mb-7">

          <p className="text-sm font-semibold text-blue-600">
            REGISTRATION
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Create an account
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Fill in the information below.
          </p>

        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-4"
        >

          {/* Name */}
          <div>

            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Full Name
            </label>

            <input
              type="text"
              placeholder="Enter your full name"
              {...register("name")}
              className="w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
            />

            {errors.name && (
              <p className="mt-2 text-sm text-red-500">
                {errors.name.message}
              </p>
            )}

          </div>

          {/* Email */}
          <div>

            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Email Address
            </label>

            <input
              type="text"
              placeholder="example@email.com"
              {...register("email")}
              className="w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
            />

            {errors.email && (
              <p className="mt-2 text-sm text-red-500">
                {errors.email.message}
              </p>
            )}

          </div>

          {/* Password */}
          <div>

            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Password
            </label>

            <div className="relative">

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Create a password"
                {...register("password")}
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 pr-20 text-sm text-slate-900 outline-none focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword((previous) => !previous)
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-blue-600"
              >
                {showPassword ? "Hide" : "Show"}
              </button>

            </div>

            {errors.password && (
              <p className="mt-2 text-sm text-red-500">
                {errors.password.message}
              </p>
            )}

          </div>

          {/* Confirm Password */}
          <div>

            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Confirm Password
            </label>

            <div className="relative">

              <input
                type={
                  showConfirmPassword
                    ? "text"
                    : "password"
                }
                placeholder="Confirm your password"
                {...register("confirmPassword")}
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 pr-20 text-sm text-slate-900 outline-none focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(
                    (previous) => !previous
                  )
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-blue-600"
              >
                {showConfirmPassword ? "Hide" : "Show"}
              </button>

            </div>

            {errors.confirmPassword && (
              <p className="mt-2 text-sm text-red-500">
                {errors.confirmPassword.message}
              </p>
            )}

          </div>

          {/* Terms */}
          <label className="flex items-start gap-2 py-2 text-sm text-slate-500">

            <input
              type="checkbox"
              className="mt-1 h-4 w-4"
            />

            <span>
              I agree to the Terms and Conditions.
            </span>

          </label>

          {/* Message */}
          {message && (
            <div className="rounded-lg bg-blue-50 p-3 text-sm text-blue-700">
              {message}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Create Account
          </button>

        </form>

        {/* Login Link */}
        <p className="mt-7 text-center text-sm text-slate-500">

          Already have an account?{" "}

          <Link
            href="/login"
            className="font-semibold text-blue-600 hover:text-blue-700"
          >
            Sign in
          </Link>

        </p>

      </div>

    </main>
  );
}