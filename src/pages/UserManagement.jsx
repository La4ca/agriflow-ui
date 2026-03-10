import React, { useState } from "react";
import { MOCK_USERS, ROLE_PERMISSIONS } from "../components/agriflow/mockData";
import { Shield, Eye, CheckCircle, Plus, Users, X } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useAuth } from "../components/agriflow/AuthContext";

const roleColors = {
  admin:      { bg: "bg-violet-100", text: "text-violet-700", dot: "bg-violet-500" },
  approver:   { bg: "bg-blue-100",   text: "text-blue-700",   dot: "bg-blue-500"   },
  data_entry: { bg: "bg-emerald-100",text: "text-emerald-700",dot: "bg-emerald-500" },
  monitor:    { bg: "bg-amber-100",  text: "text-amber-700",  dot: "bg-amber-500"  },
};

const roleLabels = {
  admin:      "Administrator",
  approver:   "Approver",
  data_entry: "Data Entry",
  monitor:    "Monitor",
};

const permLabels = [
  { key: "canView",        label: "View Data",     icon: Eye         },
  { key: "canApprove",     label: "Approve Matches",icon: CheckCircle },
  { key: "canAddData",     label: "Add/Edit Data", icon: Plus        },
  { key: "canManageUsers", label: "Manage Users",  icon: Users       },
];

export default function UserManagement() {
  const { user } = useAuth();
  const [selectedUser, setSelectedUser] = useState(null);

  if (!user?.permissions?.canManageUsers) {
    return (
      <div className="flex flex-col items-center justify-center h-80 text-center">
        <Shield className="w-12 h-12 text-slate-200 mb-3" />
        <h3 className="font-bold text-slate-700 text-lg">Access Restricted</h3>
        <p className="text-slate-400 text-sm mt-1">User management is available to Administrators only.</p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-slate-900">User Management</h2>
        <p className="text-sm text-slate-400 mt-0.5">Manage roles and access permissions for AgriFlow accounts</p>
      </div>

      {/* Role Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {Object.entries(ROLE_PERMISSIONS).map(([role, perms], i) => {
          const rc = roleColors[role];
          const count = MOCK_USERS.filter(u => u.role === role).length;
          return (
            <motion.div key={role} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
              className="bg-white rounded-2xl border border-slate-100 p-4"
            >
              <div className="flex items-center gap-2 mb-3">
                <div className={`w-2.5 h-2.5 rounded-full ${rc.dot}`} />
                <span className={`text-xs font-bold uppercase tracking-wider ${rc.text}`}>{roleLabels[role]}</span>
                <span className="ml-auto text-xs text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">{count} user{count !== 1 ? "s" : ""}</span>
              </div>
              <div className="space-y-1.5">
                {permLabels.map(({ key, label, icon: Icon }) => (
                  <div key={key} className="flex items-center gap-2 text-xs">
                    <div className={`w-4 h-4 rounded flex items-center justify-center ${perms[key] ? "bg-emerald-100" : "bg-slate-100"}`}>
                      <Icon className={`w-2.5 h-2.5 ${perms[key] ? "text-emerald-600" : "text-slate-300"}`} />
                    </div>
                    <span className={perms[key] ? "text-slate-700" : "text-slate-300 line-through"}>{label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-900 text-sm">All Accounts</h3>
          <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs gap-1.5">
            <Plus className="w-3.5 h-3.5" />Invite User
          </Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-100">
                {["User", "Role", "Department", "Permissions", ""].map(h => (
                  <th key={h} className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {MOCK_USERS.map((u, i) => {
                const rc = roleColors[u.role];
                const perms = ROLE_PERMISSIONS[u.role];
                return (
                  <tr key={u.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50 transition-colors">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-white text-xs font-bold ${rc.dot.replace("bg-", "bg-")} bg-gradient-to-br from-emerald-400 to-teal-500`}>
                          {u.avatar}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-900">{u.name}</p>
                          <p className="text-xs text-slate-400">{u.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${rc.bg} ${rc.text}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${rc.dot}`} />
                        {roleLabels[u.role]}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-sm text-slate-500">{u.department}</td>
                    <td className="px-5 py-3.5">
                      <div className="flex gap-1.5">
                        {permLabels.map(({ key, icon: Icon }) => (
                          <div key={key} title={permLabels.find(p => p.key === key)?.label}
                            className={`w-6 h-6 rounded flex items-center justify-center ${perms[key] ? "bg-emerald-100" : "bg-slate-100"}`}
                          >
                            <Icon className={`w-3 h-3 ${perms[key] ? "text-emerald-600" : "text-slate-300"}`} />
                          </div>
                        ))}
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <Button variant="ghost" size="sm" className="text-xs text-slate-400 hover:text-slate-600" onClick={() => setSelectedUser(u)}>
                        View
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}