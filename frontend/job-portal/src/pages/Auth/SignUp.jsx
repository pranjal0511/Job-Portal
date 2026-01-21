import React, { useState, useContext } from "react";
import { motion } from "framer-motion";
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Upload,
  Briefcase,
  Users,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import uploadImage from "../../utils/uploadImage";
import { AuthContext } from "../../context/Autocontext";
import { useNavigate } from "react-router-dom";

const signUpSchema = z.object({
  name: z.string().min(2, "Full name is required"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  role: z.enum(["jobseeker", "employer"]),
  profilePic: z
    .any()
    .optional()
    .refine(
      (file) =>
        !file ||
        (file instanceof File &&
          ["image/jpeg", "image/png"].includes(file.type) &&
          file.size <= 5 * 1024 * 1024),
      "Only JPG/PNG files up to 5MB allowed"
    ),
});

const SignUp = () => {
  const { login } = useContext(AuthContext);
  const [showPassword, setShowPassword] = useState(false);
   const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      role: "employer",
    },
  });

  const role = watch("role");
  const profilePic = watch("profilePic");

  const onSubmit = async (data) => {
    console.log("data", data)
    try {
      let profilePicUrl = "";
      if (data.profilePic) {
        const imageRes = await uploadImage(data.profilePic);
        profilePicUrl = imageRes.imageUrl;
      }

      console.log("profilePicUrl", profilePicUrl)

      const payload = {
        name: data.name,
        email: data.email,
        password: data.password,
        role: data.role,
        avatar: profilePicUrl,
      };

      console.log("payload ", payload)

      const res = await axiosInstance.post(
        API_PATHS.AUTH.REGISTER,
        payload
      );

      console.log("res", res)

      const { token } = res.data;

      console.log("token",token)

      if (token) {
        login(res.data, token);
      }
      if (res.data.role === "employer") {
        console.log("first")
        navigate("/employer-dashboard");
      } else {
        navigate("/find-jobs");
      }
    } catch (err) {
      console.log(err.response?.data?.message || "Signup failed");
    }
  };


  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8"
      >
        <h2 className="text-2xl font-bold text-center mb-2">
          Create Account
        </h2>
        <p className="text-gray-500 text-center mb-8">
          Join thousands of professionals finding their dream jobs
        </p>

        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Full Name */}
          <div className="mb-5">
            <label className="block text-sm font-medium mb-2">
              Full Name *
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                {...register("name")}
                className="w-full pl-10 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your full name"
              />
            </div>
            {errors.name && (
              <p className="text-red-500 text-xs mt-1">
                {errors.name.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div className="mb-5">
            <label className="block text-sm font-medium mb-2">
              Email Address *
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                {...register("email")}
                type="email"
                className="w-full pl-10 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your email"
              />
            </div>
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div className="mb-5">
            <label className="block text-sm font-medium mb-2">
              Password *
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                {...register("password")}
                type={showPassword ? "text" : "password"}
                className="w-full pl-10 pr-10 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Create a strong password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2"
              >
                {showPassword ? <EyeOff /> : <Eye />}
              </button>
            </div>
            {errors.password && (
              <p className="text-red-500 text-xs mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Profile Picture */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">
              Profile Picture (Optional)
            </label>
            <label className="flex items-center gap-3 border rounded-lg p-3 cursor-pointer">
              <Upload className="w-4 h-4" />
             {profilePic ? profilePic.name : "Upload Photo"}
              <input
                type="file"
                className="hidden"
                onChange={(e) =>
                  setValue("profilePic", e.target.files?.[0])
                }
              />
            </label>
            {errors.profilePic && (
              <p className="text-red-500 text-xs mt-1">
                {errors.profilePic.message}
              </p>
            )}
          </div>

          {/* Role */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-3">
              I am a *
            </label>
            <div className="grid grid-cols-2 gap-4">
              {[
                { key: "jobseeker", label: "Job Seeker", icon: Users },
                { key: "employer", label: "Employer", icon: Briefcase },
              ].map(({ key, label, icon: Icon }) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setValue("role", key)}
                  className={`border rounded-xl p-4 text-center ${role === key
                    ? "border-blue-500 bg-blue-50"
                    : ""
                    }`}
                >
                  <Icon className="mx-auto mb-2" />
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Submit */}
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            disabled={isSubmitting}
            className="w-full py-3 rounded-lg text-white font-semibold bg-gradient-to-r from-blue-500 to-purple-600"
          >
            {isSubmitting ? "Creating..." : "Create Account"}
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
};

export default SignUp;
