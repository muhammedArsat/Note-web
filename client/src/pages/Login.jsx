import React, { useState } from "react";
import GoogleLogo from "../assets/google-logo.svg";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";

const Login = () => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  return (
    <div className="min-h-svh w-full bg-[#121212] relative flex justify-center items-center px-4">
      {/* Background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, #494949 1px, transparent 1px),
            linear-gradient(to bottom, #494949 1px, transparent 1px)
          `,
          backgroundSize: "20px 30px",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 50% 0%, #000 60%, transparent 100%)",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 0%, #000 60%, transparent 100%)",
        }}
      />

      {/* Card */}
      <div className="z-50 w-full max-w-sm shadow-xl shadow-gray-950 rounded-lg flex flex-col space-y-3 items-center justify-center py-6 px-4 sm:px-6 bg-[#181818]">
        <h2 className="text-xl font-semibold">Login</h2>
        <p className="text-gray-400 text-sm text-center">
          Welcome back, sign in to check your notes
        </p>

        {/* Email */}
        <div className="flex flex-col space-y-2 w-full relative">
          <label htmlFor="email " className="text-sm">
            Email
          </label>
          <input
            type="text"
            name="email"
            className="input-base pl-8"
            placeholder="johndoe@gmail.com"
          />
          <span className="absolute top-11 left-2">
            <Mail strokeWidth={1.5} size={18} />
          </span>
        </div>

        {/* Password */}
        <div className="flex flex-col space-y-2 w-full relative">
          <label htmlFor="password" className="text-sm">
            Password
          </label>
          <input
            type={isPasswordVisible ? "text" : "password"}
            name="password"
            className="input-base pl-8 pr-10"
            placeholder="Min 6 characters"
          />
          <span className="absolute top-11 left-2">
            <Lock strokeWidth={1.5} size={18} />
          </span>
          <span
            className="cursor-pointer absolute right-2 top-11"
            onClick={() => setIsPasswordVisible(!isPasswordVisible)}
          >
            {isPasswordVisible ? <EyeOff size={18} /> : <Eye size={18} />}
          </span>
        </div>

        {/* Sign in */}
        <div className="w-full text-center">
          <button className="button-base w-full">Sign in</button>
        </div>

        <p className="w-full text-center text-gray-400">Or</p>

        {/* Google Login */}
        <div className="input-base w-full px-6 cursor-pointer flex justify-center items-center space-x-3">
          <img src={GoogleLogo} alt="google-logo" className="w-6 h-6" />
          <p className="text-sm">Sign in with Google</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
