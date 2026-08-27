"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import axios from "axios";

import { loginSchema } from "@/lib/validation";

type LoginForm = {
  email: string;
  password: string;
};

export default function LoginPage() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<LoginForm>();

  const onSubmit = async (data: LoginForm) => {
    setMessage("");

    // Zod validation
    const result = loginSchema.safeParse(data);

    if (!result.success) {
      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof LoginForm;

        setError(field, {
          type: "zod",
          message: issue.message,
        });
      });

      return;
    }

    try {
      // Send login data to API
      const response = await axios.post(
        "/api/login",
        result.data
      );

      // Login successful
      if (response.data.success) {
        setMessage("Login successful!");

        setTimeout(() => {
          router.push("/dashboard");
        }, 1000);

        return;
      }

      setMessage(response.data.message);

    } catch (error) {
      console.error(error);

      if (axios.isAxiosError(error)) {
        setMessage(
          error.response?.data?.message ||
          "Login failed. Please try again."
        );
      } else {
        setMessage("Login failed. Please try again.");
      }
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6 py-12">

      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-8 shadow-lg sm:p-12">

        {/* Heading */}
        <div className="mb-8">

          <p className="text-sm font-semibold text-blue-600">
            LOGIN
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Sign in to your account
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Enter your email and password below.
          </p>

        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5"
        >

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
                placeholder="Enter your password"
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

          {/* Remember */}
          <label className="flex items-center gap-2 text-sm text-slate-600">

            <input
              type="checkbox"
              className="h-4 w-4"
            />

            Remember me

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
            Sign In
          </button>

        </form>

        {/* Register Link */}
        <p className="mt-7 text-center text-sm text-slate-500">

          Don't have an account?{" "}

          <Link
            href="/register"
            className="font-semibold text-blue-600 hover:text-blue-700"
          >
            Create an account
          </Link>

        </p>

      </div>

    </main>
  );
}