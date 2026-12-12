
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";


import {
  Link2,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  CircleCheck,
} from "lucide-react";

import {
  registerSchema,
  type RegisterFormData,
} from "../schemas/registerSchema";

import "../styles/Register.css";

export default function Register() {

  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    mode: "onTouched",
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = (_data: RegisterFormData) => {
  // Demo navigation until backend registration is connected.
  reset();
  navigate("/login");
};

  return (
    <main className="sl-register-page">

      <section className="sl-register-card">

        {/* Brand Logo */}

        <div className="sl-register-brand">
          <Link2 size={30} />
          <span>ShortLink</span>
        </div>

        {/* Heading */}

        <div className="sl-register-header">
          <h1>Create your account</h1>
          <p>Shorten links. Share smarter.</p>
        </div>

        <form
          noValidate
          className="sl-register-form"
          onSubmit={handleSubmit(onSubmit)}
          onChange={() => setSuccess(false)}
        >

          {/* Full Name */}

          <div className="sl-form-group">

            <label htmlFor="fullName">Full Name</label>

            <div className={`sl-input-wrapper ${
              errors.fullName ? "sl-input-error" : ""
            }`}>

              <User size={19} />

              <input
                id="fullName"
                type="text"
                placeholder="Enter your full name"
                autoComplete="name"
                aria-invalid={!!errors.fullName}
                {...register("fullName")}
              />

            </div>

            {errors.fullName && (
              <span className="sl-error" role="alert">
                {errors.fullName.message}
              </span>
            )}

          </div>

          {/* Email Address */}

          <div className="sl-form-group">

            <label htmlFor="email">Email Address</label>

            <div className={`sl-input-wrapper ${
              errors.email ? "sl-input-error" : ""
            }`}>

              <Mail size={19} />

              <input
                id="email"
                type="email"
                placeholder="Enter your email address"
                autoComplete="email"
                aria-invalid={!!errors.email}
                {...register("email")}
              />

            </div>

            {errors.email && (
              <span className="sl-error" role="alert">
                {errors.email.message}
              </span>
            )}

          </div>

          {/* Password */}

          <div className="sl-form-group">

            <label htmlFor="password">Password</label>

            <div className={`sl-input-wrapper ${
              errors.password ? "sl-input-error" : ""
            }`}>

              <Lock size={19} />

              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Create a password"
                autoComplete="new-password"
                aria-invalid={!!errors.password}
                {...register("password")}
              />

              <button
                type="button"
                className="sl-password-toggle"
                aria-label={
                  showPassword ? "Hide password" : "Show password"
                }
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword
                  ? <EyeOff size={19} />
                  : <Eye size={19} />}
              </button>

            </div>

            {errors.password ? (
              <span className="sl-error" role="alert">
                {errors.password.message}
              </span>
            ) : (
              <span className="sl-input-hint">
                Must contain at least 8 characters.
              </span>
            )}

          </div>

          {/* Confirm Password */}

          <div className="sl-form-group">

            <label htmlFor="confirmPassword">
              Confirm Password
            </label>

            <div className={`sl-input-wrapper ${
              errors.confirmPassword ? "sl-input-error" : ""
            }`}>

              <Lock size={19} />

              <input
                id="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Re-enter your password"
                autoComplete="new-password"
                aria-invalid={!!errors.confirmPassword}
                {...register("confirmPassword")}
              />

              <button
                type="button"
                className="sl-password-toggle"
                aria-label={
                  showConfirmPassword
                    ? "Hide confirm password"
                    : "Show confirm password"
                }
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
              >
                {showConfirmPassword
                  ? <EyeOff size={19} />
                  : <Eye size={19} />}
              </button>

            </div>

            {errors.confirmPassword && (
              <span className="sl-error" role="alert">
                {errors.confirmPassword.message}
              </span>
            )}

          </div>

          {/* Register Button */}

          <button
            type="submit"
            className="sl-register-button"
          >
            Register
            <ArrowRight size={19} />
          </button>

          {/* Success Message */}

          {success && (
            <div className="sl-success" role="status">
              <CircleCheck size={20} />
              Registration details validated successfully!
            </div>
          )}

        </form>

        {/* Login Link */}

        <p className="sl-login-text">
          Already have an account?{" "}
          <a href="/login">Sign in</a>
        </p>

      </section>

    </main>
  );
}
