import React, { useState } from "react";
import { Sprout, Eye, EyeOff, LogIn, Shield } from "lucide-react";
import { useAuth } from "./AuthContext";
import { Button } from "@/components/ui/button";
import { MOCK_USERS } from "./mockData";

const roleColors = {
  admin:      "bg-violet-100 text-violet-700",
  approver:   "bg-blue-100 text-blue-700",
  data_entry: "bg-emerald-100 text-emerald-700",
  monitor:    "bg-amber-100 text-amber-700",
};

const roleLabels = {
  admin:      "Administrator",
  approver:   "Approver",
  data_entry: "Data Entry",
  monitor:    "Monitor",
};

export default function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    const result = login(email, password);
    if (!result.success) setError(result.error);
    setLoading(false);
  };

  const quickLogin = (u) => {
    setEmail(u.email);
    setPassword(u.password);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 flex items-center justify-center p-4">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10"
        style={{ backgroundImage: "radial-gradient(circle at 2px 2px, rgba(255,255,255,0.3) 1px, transparent 0)", backgroundSize: "40px 40px" }}
      />

      <div className="w-full max-w-4xl relative z-10 flex flex-col lg:flex-row gap-6">
        {/* Left Panel */}
        <div className="flex-1 flex flex-col justify-center px-2 py-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-24 h-13 rounded-xl bg-white flex items-center justify-center shadow-lg shadow-emerald-500/20 shrink-0">
            {/* <img 
              src="assets/logo/logo.png"
              alt="AgriFlow Logo"
              className="w-30 h-30 object-contain"
            /> */}
            <img
              src="/logo.png"
              alt="AgriFlow Logo"
              className="w-30 h-30 object-contain"
            />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold text-white tracking-tight">AgriFlow</h1>
              <p className="text-emerald-400 text-sm font-medium">Smart Food Distribution · Cebu</p>
            </div>
          </div>
          <h2 className="text-2xl font-bold text-white mb-2 leading-tight">
            Connecting surplus to needs<br />across every barangay.
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
            A real-time food distribution intelligence platform piloted in Cebu, designed to scale across the Philippines.
          </p>

          {/* Quick Login Credentials */}
          <div className="mt-8">
            <p className="text-xs text-slate-500 uppercase tracking-widest font-semibold mb-3 flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5" /> Demo Accounts
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {MOCK_USERS.map(u => (
                <button
                  key={u.id}
                  onClick={() => quickLogin(u)}
                  className="text-left p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all group"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-6 h-6 rounded-md bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white text-xs font-bold">
                      {u.avatar}
                    </div>
                    <span className="text-white text-xs font-semibold">{u.name}</span>
                  </div>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${roleColors[u.role]}`}>
                    {roleLabels[u.role]}
                  </span>
                  <p className="text-slate-500 text-[10px] mt-1.5 font-mono group-hover:text-slate-400 transition-colors">
                    {u.email}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Panel — Login Form */}
        <div className="lg:w-[380px] bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl shadow-black/40 p-8 flex flex-col justify-center">
          <h3 className="text-xl font-bold text-slate-900 mb-1">Sign in</h3>
          <p className="text-sm text-slate-400 mb-6">Access your AgriFlow dashboard</p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@agriflow.ph"
                className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-400 transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">Password</label>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full h-11 px-4 pr-11 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-400 transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-xs text-red-600 bg-red-50 px-3 py-2 rounded-lg">{error}</p>
            )}

            <Button
              type="submit"
              disabled={loading}
              className="w-full h-11 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-xl font-semibold text-sm shadow-lg shadow-emerald-500/20 transition-all"
            >
              {loading ? (
                <span className="flex items-center gap-2"><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Signing in...</span>
              ) : (
                <span className="flex items-center gap-2"><LogIn className="w-4 h-4" />Sign In</span>
              )}
            </Button>
          </form>

          <p className="text-center text-xs text-slate-400 mt-6">
            AgriFlow Pilot Program · Cebu Province<br/>
            <span className="text-emerald-600 font-medium">Powered by Matira Matibay</span>
          </p>
        </div>
      </div>
    </div>
  );
}