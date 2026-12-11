import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";
import AuthField from "./authfield";

const SignupForm = () => {
  const navigate = useNavigate();
  const [values, setValues] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues({ ...values, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const validate = () => {
    const next = {};
    if (!values.fullName.trim()) {
      next.fullName = "Please enter your full name";
    }
    if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) {
      next.email = "Please enter a valid email address";
    }
    if (!values.password) {
      next.password = "Please enter a password";
    }
    if (!values.confirmPassword) {
      next.confirmPassword = "Please confirm your password";
    } else if (values.confirmPassword !== values.password) {
      next.confirmPassword = "Passwords do not match";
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
    <section className="flex min-h-[calc(100vh-72px)] w-full items-center justify-center bg-white px-4 py-6">
      <div
        data-aos="fade-up"
        className="w-full max-w-[581px] overflow-hidden rounded-xl border border-slate-900 bg-white shadow-[0_20px_50px_rgba(0,0,0,0.12)]"
      >
        <div className="flex h-[68px] items-center justify-center bg-[#dcfce7] px-4 sm:h-[85px]">
          <h1 className="text-center text-2xl font-bold text-slate-900 sm:text-3xl">
            Create Hope Today
          </h1>
        </div>

        <form
          noValidate
          onSubmit={handleSubmit}
          className="px-5 pb-8 pt-7 sm:px-8 sm:pb-8 sm:pt-8"
        >
          <div className="flex flex-col gap-4">
            <AuthField
              label="Full Name"
              name="fullName"
              placeholder="Enter your full name"
              icon={FaUser}
              value={values.fullName}
              onChange={handleChange}
              error={errors.fullName}
              autoComplete="name"
            />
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
              autoComplete="new-password"
            />
            <AuthField
              label="Confirm Password"
              name="confirmPassword"
              type="password"
              placeholder="Confirm your password"
              icon={FaLock}
              value={values.confirmPassword}
              onChange={handleChange}
              error={errors.confirmPassword}
              autoComplete="new-password"
            />
          </div>

          <button
            type="submit"
            className="mt-6 h-10 w-full cursor-pointer rounded bg-gradient-to-r from-[#008438] to-[#006837] text-base font-bold text-white shadow-[0_8px_18px_rgba(0,104,55,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110"
          >
            Sign Up
          </button>

          <p className="mt-6 text-center text-base text-slate-900">
            Already have an account?{" "}
            <Link to="/login" className="text-[#0a7d3a] hover:underline">
              Login
            </Link>
          </p>
        </form>
      </div>
    </section>
  );
};

export default SignupForm;