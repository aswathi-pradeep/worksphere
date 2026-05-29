import { motion } from "framer-motion";

export default function Loader({ message = "Loading..." }) {
  return (
    <div className="min-h-[280px] w-full flex flex-col items-center justify-center gap-4 py-10">
      <motion.div
        className="relative flex items-center justify-center"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.25 }}
      >
        <motion.div
          className="w-14 h-14 rounded-full border-4 border-slate-200"
        />

        <motion.div
          className="absolute w-14 h-14 rounded-full border-4 border-transparent border-t-blue-600"
          animate={{ rotate: 360 }}
          transition={{
            repeat: Infinity,
            duration: 0.8,
            ease: "linear",
          }}
        />

        <motion.div
          className="absolute w-3 h-3 rounded-full bg-blue-600"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{
            repeat: Infinity,
            duration: 1,
            ease: "easeInOut",
          }}
        />
      </motion.div>

      <motion.p
        className="text-sm font-medium text-slate-500 tracking-wide"
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        {message}
      </motion.p>
    </div>
  );
}
