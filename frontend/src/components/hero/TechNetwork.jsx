import { motion } from "framer-motion";
import {
  Cloud,
  Code2,
  Database,
  Globe,
  MessageSquare,
  Server,
  Shield,
} from "lucide-react";

const techNodes = [
  {
    icon: <Code2 size={22} />,
    label: "React",
    top: "8%",
    left: "42%",
    color: "#60a5fa",
  },
  {
    icon: <Server size={22} />,
    label: "Node.js",
    top: "38%",
    left: "82%",
    color: "#22c55e",
  },
  {
    icon: <Database size={22} />,
    label: "MongoDB",
    top: "75%",
    left: "45%",
    color: "#16a34a",
  },
  {
    icon: <Globe size={22} />,
    label: "Express",
    top: "38%",
    left: "2%",
    color: "#38bdf8",
  },
  {
    icon: <Cloud size={22} />,
    label: "AWS",
    top: "18%",
    left: "75%",
    color: "#f97316",
  },
  {
    icon: <Shield size={22} />,
    label: "JWT",
    top: "68%",
    left: "12%",
    color: "#a855f7",
  },
  {
    icon: <MessageSquare size={22} />,
    label: "Socket.IO",
    top: "70%",
    left: "75%",
    color: "#ec4899",
  },
];

const TechNetwork = () => {
  return (
    <div
      className="relative mt-10 mx-auto w-[340px] h-[340px]"
      style={{ perspective: 1000 }}
    >
      {/* Connection Lines */}

      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 340 340"
      >
        {[
          [170, 170, 170, 40],
          [170, 170, 300, 140],
          [170, 170, 170, 290],
          [170, 170, 40, 140],
          [170, 170, 265, 70],
          [170, 170, 60, 250],
          [170, 170, 275, 255],
        ].map(([x1, y1, x2, y2], i) => (
          <motion.line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="rgba(96,165,250,0.25)"
            strokeWidth="1.5"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            transition={{ duration: 1.5, delay: i * 0.1 }}
          />
        ))}
      </svg>

      {/* Center */}

      <motion.div
        animate={{
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
        className="absolute left-1/2 top-1/2
                   -translate-x-1/2
                   -translate-y-1/2
                   w-24 h-24 rounded-full
                   flex flex-col items-center justify-center"
        style={{
          background:
            "linear-gradient(135deg,#2563eb,#7c3aed)",
          boxShadow:
            "0 0 30px rgba(96,165,250,.4)",
        }}
      >
        <span className="text-white font-bold text-lg">
          MERN
        </span>

        <span className="text-white/70 text-xs">
          Stack
        </span>
      </motion.div>

      {/* Nodes */}

      {techNodes.map((node, index) => (
        <motion.div
          key={index}
          whileHover={{
            scale: 1.15,
            y: -5,
          }}
          animate={{
            y: [0, -6, 0],
          }}
          transition={{
            duration: 3 + index,
            repeat: Infinity,
          }}
          className="absolute"
          style={{
            top: node.top,
            left: node.left,
          }}
        >
          <div
            className="w-16 h-16 rounded-2xl
                       flex flex-col
                       items-center
                       justify-center
                       border"
            style={{
              background: "var(--glass-bg)",
              borderColor: node.color,
              color: node.color,
              backdropFilter: "blur(12px)",
            }}
          >
            {node.icon}

            <span
              className="text-[10px] mt-1"
              style={{
                color: "var(--text-primary)",
              }}
            >
              {node.label}
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default TechNetwork;
