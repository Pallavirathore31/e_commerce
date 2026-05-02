"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import Swal from "sweetalert2";

export default function AdminLogin() {
  const [err, setErr] = useState("");
  const login = useAuthStore((s) => s.login);
  const loading = useAuthStore((s) => s.loading);
  const router = useRouter();

  const schema = Yup.object({
    email: Yup.string().email("Invalid email").required("Email is required"),
    password: Yup.string().min(6, "At least 6 characters").required("Password is required"),
  });

  return (
    <div
      className="relative flex items-center justify-center w-screen h-screen bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: "url('/images/logininimage.png')",
      }}
    >
      <div className="absolute inset-0 bg-black/50"></div>

      {/* logo */}
      <img
        src="/images/logo.png"
        alt="Lanamai Logo"
        className="absolute top-8 left-8 w-36 h-auto z-10"
      />

      {/* login card */}
      <div className="relative z-10 w-full max-w-sm bg-white/90 backdrop-blur-lg p-8 rounded-2xl shadow-2xl">
        <h2 className="text-3xl font-semibold text-center mb-6 text-purple-800 drop-shadow">
          Admin Login
        </h2>

        <Formik
          initialValues={{ email: "", password: "" }}
          validationSchema={schema}
          enableReinitialize
          onSubmit={async (values, { setSubmitting }) => {
            setErr("");
            const ok = await login(values);
            if (ok) {
              await Swal.fire({
                title: "Welcome!",
                text: "Login successful!",
                icon: "success",
                timer: 1500,
                showConfirmButton: false,
              });
              router.push("/admin");
            } else {
              const errorMsg = useAuthStore.getState().error || "Login failed";
              await Swal.fire({
                title: "Login Failed!",
                text: errorMsg,
                icon: "error",
              });
              setErr(errorMsg);
            }
            setSubmitting(false);
          }}
        >
          {({ isSubmitting }) => (
            <Form noValidate className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1 text-gray-800">
                  Email
                </label>
                <Field
                  name="email"
                  type="email"
                  className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-300"
                />
                <div className="text-xs text-red-600 mt-1">
                  <ErrorMessage name="email" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1 text-gray-800">
                  Password
                </label>
                <Field
                  name="password"
                  type="password"
                  className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-300"
                />
                <div className="text-xs text-red-600 mt-1">
                  <ErrorMessage name="password" />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading || isSubmitting}
                className="w-full bg-purple-700 text-white py-2 rounded-md hover:bg-purple-800 transition"
              >
                {loading || isSubmitting ? "Logging in..." : "Login"}
              </button>

              {err && <p className="text-red-600 text-sm mt-2">{err}</p>}
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}
