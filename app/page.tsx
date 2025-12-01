'use client'
import { motion } from 'framer-motion'

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center text-center px-6 bg-black text-gray-100">
      <motion.h1 
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text"
      >
        Synapsetech
      </motion.h1>
      
      <p className="mt-4 text-lg md:text-xl text-gray-400 max-w-2xl">
        AI-driven DinOps and business automation to redefine operational intelligence.
      </p>
    </main>
  )
}
