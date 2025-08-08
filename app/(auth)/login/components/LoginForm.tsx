'use client'

import { Formik, Form, Field, ErrorMessage, FormikHelpers } from "formik";
import { useId, useState } from "react";
import * as Yup from 'yup';
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useAuthStore } from "@/app/store/auth";

export type FormValuesLogin = {
    email: string;
    password: string;
};

const initialValues: FormValuesLogin = {
    email: '',
    password: '',
};

const FeedbackSchema = Yup.object().shape({
    email: Yup.string()
        .email('Invalid email')
        .required('Required'),
    password: Yup.string()
        .min(6, 'Too short')
        .max(15, 'Too long')
        .required('Required'),
});

export default function LoginForm() {
    const emailField = useId();
    const passwordField = useId();

  const {login } = useAuthStore();
    const router = useRouter(); 

    const handleSubmit = async (
        values: FormValuesLogin,
        actions: FormikHelpers<FormValuesLogin>
    ) => {
try {
  const res = await login(values);
  toast.success('User Logged in!');
  router.push('/recipes');
} catch (error) {
  toast.error('Something went wrong...');
  console.log(error);
  
      }
      actions.resetForm();
    
    };

  return (
    <div className="max-w-md mx-auto mt-12 p-8 bg-[#f3f9f4] shadow-lg rounded-2xl border border-[#a3bfae]">
      <h2 className="text-3xl font-bold text-[#254d32] mb-6 text-center tracking-wide">LogIn</h2>

      <Formik
        initialValues={initialValues}
        onSubmit={handleSubmit}
        validationSchema={FeedbackSchema}
      >
          <Form className="flex flex-col gap-5">
            <div>
              <label htmlFor={emailField} className="block text-sm font-medium text-[#254d32]">Email</label>
              <Field
                type="email"
                name="email"
                id={emailField}
                autoComplete="off"
                className="w-full mt-1 px-4 py-2 border border-[#a3bfae] rounded-md bg-[#ffffff] text-[#1f2b20] focus:outline-none focus:ring-2 focus:ring-[#6c9a7a]"
              />
              <ErrorMessage name="email" component="span" className="text-sm text-red-500" />
            </div>

            <div>
              <label htmlFor={passwordField} className="block text-sm font-medium text-[#254d32]">Password</label>
              <Field
                type="password"
                name="password"
                id={passwordField}
                autoComplete="off"
                className="w-full mt-1 px-4 py-2 border border-[#a3bfae] rounded-md bg-[#ffffff] text-[#1f2b20] focus:outline-none focus:ring-2 focus:ring-[#6c9a7a]"
              />
              <ErrorMessage name="password" component="span" className="text-sm text-red-500" />
            </div>

            
            <button
              type="submit"
              className="mt-4 bg-[#254d32] text-white py-2 px-4 rounded-md hover:bg-[#1f402a] transition-colors"
            >
            Login
            </button>
          </Form>
      </Formik>

      <div className="mt-4 text-center text-sm text-[#254d32]">
        Don’t have an account? <Link href="/register" className="underline hover:text-[#1f402a]">Register now</Link>
      </div>
    </div>
  );
}
