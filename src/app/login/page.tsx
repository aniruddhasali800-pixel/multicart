"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { ClipLoader } from "react-spinners";
import { signIn } from "next-auth/react";
import { FaUser, FaStore, FaUserShield } from "react-icons/fa";

export default function LoginPage() {
  const [loadingRole, setLoadingRole] = useState<string | null>(null);
  const router = useRouter();

  const handleRoleLogin = async (role: "user" | "vendor" | "admin") => {
    setLoadingRole(role);
    try {
      const email = `${role}@demo.com`;
      const res = await signIn("credentials", {
        email,
        password: "secret_bypass_password_for_roles",
        redirect: false,
      });

      if (res?.error) {
        alert("Login failed");
        setLoadingRole(null);
      } else {
        router.push("/");
      }
    } catch (error) {
      console.log(error);
      setLoadingRole(null);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white p-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-md bg-white/10 backdrop-blur-md rounded-3xl shadow-2xl p-8 border border-white/20 text-center"
      >
        <h1 className="text-3xl font-semibold mb-2">
          Welcome to <span className="text-blue-400">MultiCart</span>
        </h1>
        <p className="text-gray-400 mb-8">Select a role to enter the application</p>

        <div className="flex flex-col gap-4">
          <button
            onClick={() => handleRoleLogin("user")}
            disabled={loadingRole !== null}
            className="flex items-center justify-center gap-3 bg-gradient-to-r from-blue-500 to-blue-700 py-3 rounded-xl font-medium hover:opacity-90 transition disabled:opacity-50"
          >
            {loadingRole === "user" ? (
              <ClipLoader size={20} color="white" />
            ) : (
              <>
                <FaUser /> Continue as User
              </>
            )}
          </button>

          <button
            onClick={() => handleRoleLogin("vendor")}
            disabled={loadingRole !== null}
            className="flex items-center justify-center gap-3 bg-gradient-to-r from-green-500 to-green-700 py-3 rounded-xl font-medium hover:opacity-90 transition disabled:opacity-50"
          >
            {loadingRole === "vendor" ? (
              <ClipLoader size={20} color="white" />
            ) : (
              <>
                <FaStore /> Continue as Vendor
              </>
            )}
          </button>

          <button
            onClick={() => handleRoleLogin("admin")}
            disabled={loadingRole !== null}
            className="flex items-center justify-center gap-3 bg-gradient-to-r from-purple-500 to-purple-700 py-3 rounded-xl font-medium hover:opacity-90 transition disabled:opacity-50"
          >
            {loadingRole === "admin" ? (
              <ClipLoader size={20} color="white" />
            ) : (
              <>
                <FaUserShield /> Continue as Admin
              </>
            )}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
