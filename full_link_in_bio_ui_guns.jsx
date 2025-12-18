import { BrowserRouter, Routes, Route, Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

const mockUser = {
  username: "kenzooxo",
  badge: "verified",
  views: 12345,
  bio: "Welcome to my page",
  links: [
    { title: "Twitter", url: "https://twitter.com" },
    { title: "Discord", url: "https://discord.com" },
    { title: "YouTube", url: "https://youtube.com" }
  ],
  theme: { bg: "#000000", button: "#2563EB", text: "#ffffff" }
};

function Navbar() {
  return (
    <div className="flex items-center justify-between px-6 py-4 border-b">
      <h1 className="text-xl font-bold">LinkSite</h1>
      <div className="flex gap-4">
        <Link to="/login">Login</Link>
        <Link to="/dashboard">Dashboard</Link>
      </div>
    </div>
  );
}

function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center">
      <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-5xl font-extrabold mb-6">
        Your links. One page.
      </motion.h1>
      <p className="text-gray-500 mb-8">Create a clean public profile in seconds</p>
      <Button size="lg">Get Started</Button>
    </div>
  );
}

function Profile() {
  const { username } = useParams();
  const user = mockUser;
  const [count, setCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount(prev => (prev < user.views ? prev + Math.ceil(user.views / 100) : prev));
    }, 20);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center mt-16" style={{ background: user.theme.bg, color: user.theme.text, minHeight: '100vh' }}>
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-[360px] mx-auto my-8 p-6 rounded-2xl shadow-lg text-center"
      >
        <h2 className="text-2xl font-bold">@{username}</h2>
        <span className="text-xs bg-blue-600 text-white px-2 py-1 rounded-full">{user.badge}</span>
        <p className="text-gray-400 mt-2">{user.bio}</p>

        <div className="mt-6 flex flex-col gap-4">
          {user.links.map((link, i) => (
            <motion.a
              key={i}
              href={link.url}
              target="_blank"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + i * 0.1, type: "spring", stiffness: 100 }}
            >
              <Button style={{ background: user.theme.button, color: user.theme.text }}
                whileHover={{ scale: 1.05, backgroundColor: "#1D4ED8" }}
                whileTap={{ scale: 0.95 }}
              >
                {link.title}
              </Button>
            </motion.a>
          ))}
        </div>

        <motion.p animate={{ opacity: 1 }} className="text-gray-400 mt-4">Views: {count}</motion.p>
      </motion.div>

      <motion.div
        className="absolute inset-0 -z-10"
        animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }}
        transition={{ duration: 15, repeat: Infinity, repeatType: "loop" }}
        style={{ background: `linear-gradient(135deg, #ff7eb3, #ff758c)` }}
      />
    </div>
  );
}

function Dashboard() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card><CardContent className="p-6">Total Users: 1,204</CardContent></Card>
        <Card><CardContent className="p-6">Premium Users: 143</CardContent></Card>
        <Card><CardContent className="p-6">Total Views: 982,332</CardContent></Card>
        <Card><CardContent className="p-6">Revenue: $2,340</CardContent></Card>
      </div>

      <h2 className="text-xl font-semibold mt-10 mb-4">Recent Activity</h2>
      <Card>
        <CardContent className="p-6 space-y-2 text-sm">
          <p>kenzooxo upgraded to Premium</p>
          <p>user123 changed username</p>
          <p>admin banned spammer01</p>
        </CardContent>
      </Card>
    </div>
  );
}

function Login() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <Card className="w-[360px]">
        <CardContent className="p-6 flex flex-col gap-4">
          <h2 className="text-xl font-bold">Login</h2>
          <input placeholder="Email" className="border p-2 rounded" />
          <input placeholder="Password" type="password" className="border p-2 rounded" />
          <Button>Login</Button>
        </CardContent>
      </Card>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/:username" element={<Profile />} />
      </Routes>
    </BrowserRouter>
  );
}
