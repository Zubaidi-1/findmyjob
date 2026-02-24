import * as yup from "yup";

export const LoginSchema = yup.object({
  email: yup.string().email().required(" البريد الألكتروني مطلوب"),
  password: yup.string().required("كلمة المرور مطلوبة"),
});

export const RegisterSchema = yup.object({
  name: yup
    .string()
    .required("الأسم مطلوب")
    .max(20, "الأسم يجب ان لا يزيد عن 20 حرف")
    .min(3, "الأسم يجب ان لا يقل عن 3 احرف"),
  email: yup.string().email().required(" البريد الألكتروني مطلوب"),
  password: yup
    .string()
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])/,
      "يجب أن يحتوي على حرف كبير وصغير على الأقل",
    )
    .matches(/(?=.*[0-9])/, "يجب أن يحتوي على رقم على الأقل")
    .matches(
      /(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?])/,
      "يجب أن يحتوي على رمز خاص على الأقل",
    )
    .max(16, "كلمة المرور يجب ان لا تزيد عن 16 حرف")
    .min(8, "كلمة المرور يجب ان لا تقل عن 8 احرف"),

  password_confirmation: yup
    .string()
    .oneOf([yup.ref("password")], "يجب أن تطابق كلمة المرور")
    .required("تأكيد كلمة المرور مطلوب"),
});
