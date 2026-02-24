"use client";
import { RegisterSchema } from "@/schemas/auth/AuthSchemas";
import { createClient } from "@/util/client";
import { yupResolver } from "@hookform/resolvers/yup";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { AiOutlineLoading3Quarters } from "react-icons/ai";

export default function Register() {
  const [loading, setLoading] = useState(false);
  const [signupError, setSignupError] = useState(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({ resolver: yupResolver(RegisterSchema) });

  const wait = async (ms = 2000) => {
    await new Promise((resolve) => setTimeout(resolve, 200));
  };
  const onSubmit = async (values) => {
    setLoading(true);
    wait();
    const supabase = createClient();
    const { error } = await supabase.auth.signUp({
      ...values,
      options: { data: { display_name: values.name } },
    });
    if (error) {
      setSignupError(error);
      setLoading(false);
      return;
    }
    setLoading(false);
    alert("Check your email to confirm your account!");
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#04080f] via-[#0d1b2a] to-[#1b263b] px-4">
      <div className="w-full max-w-md bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl shadow-2xl p-8">
        <h1 className="text-3xl font-bold text-center text-[#dae3e5] mb-8">
          إنشاء حساب
        </h1>

        <form
          className="flex flex-col gap-5"
          dir="rtl"
          onSubmit={handleSubmit(onSubmit)}
        >
          {/* Name */}
          <div className="flex flex-col gap-2">
            <label className="text-sm text-[#cbd5e1]">الاسم</label>
            <input
              {...register("name")}
              type="text"
              placeholder="عمر"
              className="bg-[#1e293b] text-white rounded-lg p-3 border border-[#334155] focus:border-[#507dbc] focus:ring-2 focus:ring-[#507dbc]/40 outline-none transition-all duration-200"
            />
            {errors.name ? (
              <p className="text-sm text-red-500">{errors.name.message}</p>
            ) : (
              ""
            )}
          </div>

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
            )}{" "}
          </div>

          {/* Confirm Password */}
          <div className="flex flex-col gap-2">
            <label className="text-sm text-[#cbd5e1]">تأكيد كلمة المرور</label>
            <input
              {...register("password_confirmation")}
              type="password"
              placeholder="********"
              className="bg-[#1e293b] text-white rounded-lg p-3 border border-[#334155] focus:border-[#507dbc] focus:ring-2 focus:ring-[#507dbc]/40 outline-none transition-all duration-200"
            />
            {errors.password_confirmation ? (
              <p className="text-sm text-red-500">
                {errors.password_confirmation.message}
              </p>
            ) : (
              ""
            )}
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
              "انشاء حساب"
            )}
          </button>

          {/* Divider */}
          <div className="border-t border-white/10 my-4"></div>

          {/* Already have account */}
          <p className="text-center text-sm text-[#cbd5e1]">
            عندك حساب؟{" "}
            <a
              href="/login"
              className="text-[#507dbc] hover:underline font-medium"
            >
              تسجيل الدخول
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}
