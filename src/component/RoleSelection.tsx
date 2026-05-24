'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { signIn } from 'next-auth/react'
import { AiOutlineUser, AiOutlineDashboard } from 'react-icons/ai'
import { ClipLoader } from 'react-spinners'

export default function RoleSelection() {
  const [loading, setLoading] = useState<string | null>(null)

  const handleRoleSelect = async (role: 'user' | 'admin') => {
    setLoading(role)
    const email = role === 'admin' ? 'demo.admin@example.com' : 'demo.user@example.com'
    const password = 'secret_bypass_password_for_roles'

    try {
      await signIn('credentials', {
        email,
        password,
        callbackUrl: '/',
      })
    } catch (error) {
      console.error('Sign in error:', error)
      setLoading(null)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white p-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-2xl bg-white/5 backdrop-blur-xl rounded-[2.5rem] shadow-2xl p-12 border border-white/10 text-center"
      >
        <motion.h1 
          className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Welcome to Multicart
        </motion.h1>
        <p className="text-gray-400 text-lg mb-12">Select your access level to continue to the dashboard</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* User Card */}
          <motion.div
            whileHover={{ scale: 1.03, translateY: -5 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => !loading && handleRoleSelect('user')}
            className={`relative cursor-pointer group p-8 rounded-3xl border transition-all duration-300 ${
              loading === 'user' ? 'border-blue-500 bg-blue-500/10' : 'border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10'
            }`}
          >
            <div className="flex flex-col items-center gap-6">
              <div className="p-5 rounded-2xl bg-blue-500/20 text-blue-400 group-hover:scale-110 transition-transform">
                <AiOutlineUser size={48} />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">User Access</h3>
                <p className="text-gray-400 text-sm">Browse products and manage your cart</p>
              </div>
              {loading === 'user' && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-3xl">
                  <ClipLoader color="#3b82f6" size={40} />
                </div>
              )}
            </div>
          </motion.div>

          {/* Admin Card */}
          <motion.div
            whileHover={{ scale: 1.03, translateY: -5 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => !loading && handleRoleSelect('admin')}
            className={`relative cursor-pointer group p-8 rounded-3xl border transition-all duration-300 ${
              loading === 'admin' ? 'border-purple-500 bg-purple-500/10' : 'border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10'
            }`}
          >
            <div className="flex flex-col items-center gap-6">
              <div className="p-5 rounded-2xl bg-purple-500/20 text-purple-400 group-hover:scale-110 transition-transform">
                <AiOutlineDashboard size={48} />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">Admin Access</h3>
                <p className="text-gray-400 text-sm">Manage inventory, orders and vendors</p>
              </div>
              {loading === 'admin' && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-3xl">
                  <ClipLoader color="#a855f7" size={40} />
                </div>
              )}
            </div>
          </motion.div>
        </div>

        <motion.p 
          className="mt-12 text-gray-500 text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          By selecting a role, you agree to our terms and conditions.
        </motion.p>
      </motion.div>
    </div>
  )
}
