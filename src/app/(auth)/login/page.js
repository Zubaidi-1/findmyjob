"use client";
import { LoginSchema } from "@/schemas/auth/AuthSchemas";
import { createClient } from "@/util/client";
import { yupResolver } from "@hookform/resolvers/yup";
import { redirect } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { AiOutlineLoading3Quarters } from "react-icons/ai";

export default function Login() {
  const {
    formState: { errors },
    handleSubmit,
    reset,
    register,
  } = useForm({ resolver: yupResolver(LoginSchema) });

  const [loading, setLoading] = useState(false);
  const [loginError, setLoginError] = useState(null);

  const onSubmit = async (values) => {
    setLoading(true);
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ ...values });
    console.log(error);

    if (error) {
      setLoginError(error.message);
      setLoading(false);
      return;
    }
    redirect("/dashboard");
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#04080f] via-[#0d1b2a] to-[#1b263b] px-4">
      <div className="w-full max-w-md bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl shadow-2xl p-8">
        <h1 className="text-3xl font-bold text-center text-[#dae3e5] mb-8">
          تسجيل الدخول
        </h1>
        {loginError ? <p className="text-sm text-red-500">{loginError}</p> : ""}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-5"
          dir="rtl"
        >
          {/* Email */}
          <div className="flex flex-col gap-2">
            <label className="text-sm text-[#cbd5e1]">البريد الإلكتروني</label>
            <input
              {...register("email")}
              type="email"
              placeholder="example@example.com"
              className="bg-[#1e293b] text-white rounded-lg p-3 border border-[#334155] focus:border-[#507dbc] focus:ring-2 focus:ring-[#507dbc]/40 outline-none transition-all duration-200"
            />
            {errors.email ? (
              <p className="text-sm text-red-500">{errors.email.message}</p>
            ) : (
              ""
            )}
          </div>

          {/* Password */}
          <div className="flex flex-col gap-2">
            <label className="text-sm text-[#cbd5e1]">كلمة المرور</label>
            <input
              {...register("password")}
              type="password"
              placeholder="********"
              className="bg-[#1e293b] text-white rounded-lg p-3 border border-[#334155] focus:border-[#507dbc] focus:ring-2 focus:ring-[#507dbc]/40 outline-none transition-all duration-200"
            />
            {errors.password ? (
              <p className="text-sm text-red-500">{errors.password.message}</p>
            ) : (
              ""
            )}
          </div>

          {/* Forgot Password */}
          <div className="text-sm text-left">
            <a href="#" className="text-[#507dbc] hover:underline">
              نسيت كلمة المرور؟
            </a>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="mt-2 bg-[#507dbc] hover:bg-[#3a6ea5] text-white font-semibold py-3 rounded-lg transition-all duration-200 shadow-lg hover:shadow-[#507dbc]/40"
          >
            {loading ? (
              <div className="animate-spin w-fit flex justify-center items-center justify-self-center self-center">
                <AiOutlineLoading3Quarters />
              </div>
            ) : (
              "تسجيل دخول"
            )}{" "}
          </button>

          {/* Divider */}
          <div className="border-t border-white/10 my-4"></div>

          {/* Don't have account */}
          <p className="text-center text-sm text-[#cbd5e1]">
            ما عندك حساب؟{" "}
            <a
              href="/register"
              className="text-[#507dbc] hover:underline font-medium"
            >
              إنشاء حساب
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}
