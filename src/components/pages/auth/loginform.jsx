import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock } from "react-icons/fa";
import AuthField from "./authfield";

const LoginForm = () => {
  const navigate = useNavigate();
  const [values, setValues] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues({ ...values, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const validate = () => {
    const next = {};
    if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) {
      next.email = "Please enter a valid email address";
    }
    if (!values.password) {
      next.password = "Please enter your password";
    }
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length === 0) {
      navigate("/");
    }
  };

  return (
    <section className="flex min-h-[calc(100vh-72px)] w-full items-start justify-center bg-white px-4 pb-12 pt-16">
      <div
        data-aos="fade-up"
        className="w-full max-w-[581px] overflow-hidden rounded-xl border border-slate-900 bg-white shadow-[0_20px_50px_rgba(0,0,0,0.12)]"
      >
        <div className="flex h-[68px] items-center justify-center bg-[#dcfce7] px-4 sm:h-[85px]">
          <h1 className="text-center text-2xl font-bold text-slate-900 sm:text-3xl">
            Join The Movement
          </h1>
        </div>

        <form
          noValidate
          onSubmit={handleSubmit}
          className="px-5 pb-8 pt-7 sm:px-8 sm:pb-8 sm:pt-8"
        >
          <div className="flex flex-col gap-4">
            <AuthField
              label="Email Address"
              name="email"
              type="email"
              placeholder="Enter your email"
              icon={FaEnvelope}
              value={values.email}
              onChange={handleChange}
              error={errors.email}
              autoComplete="email"
            />
            <AuthField
              label="Password"
              name="password"
              type="password"
              placeholder="Enter your password"
              icon={FaLock}
              value={values.password}
              onChange={handleChange}
              error={errors.password}
              autoComplete="current-password"
            />
          </div>

          <div className="mt-6 flex justify-end">
            <button
              type="button"
              className="cursor-pointer text-[15px] text-slate-900 hover:underline"
            >
              Forgot Password?
            </button>
          </div>

          <button
            type="submit"
            className="mt-6 h-10 w-full cursor-pointer rounded bg-gradient-to-r from-[#008438] to-[#006837] text-base font-bold text-white shadow-[0_8px_18px_rgba(0,104,55,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110"
          >
            Login
          </button>

          <p className="mt-6 text-center text-base text-slate-900">
            Don’t have a Zoo Pass?{" "}
            <Link to="/signup" className="text-[#0a7d3a] hover:underline">
              Sign Up
            </Link>
          </p>
        </form>
      </div>
    </section>
  );
};

export default LoginForm;