"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { mockMerchant } from "@/lib/mock-data";
import {
  Bell,
  CreditCard,
  Key,
  MapPin,
  Shield,
  User,
  Users,
} from "lucide-react";
import * as React from "react";

const settingsSections = [
  { id: "profile", label: "Business Profile", icon: User },
  { id: "locations", label: "Locations", icon: MapPin },
  { id: "team", label: "Team Members", icon: Users },
  { id: "billing", label: "Billing", icon: CreditCard },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "api", label: "API Keys", icon: Key },
  { id: "security", label: "Security", icon: Shield },
];

export default function SettingsPage() {
  const [activeSection, setActiveSection] = React.useState("profile");

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white">Settings</h1>
        <p className="mt-1 text-sm text-surface-400">
          Manage your business profile, team, and account settings.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[250px_1fr]">
        {/* Sidebar Navigation */}
        <nav className="space-y-1">
          {settingsSections.map((section) => {
            const Icon = section.icon;
            return (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                  activeSection === section.id
                    ? "bg-brand-500/10 text-brand-400"
                    : "text-surface-400 hover:bg-surface-800/50 hover:text-surface-200"
                }`}
              >
                <Icon className="h-4 w-4" />
                {section.label}
              </button>
            );
          })}
        </nav>

        {/* Content */}
        <div className="space-y-6">
          {activeSection === "profile" && (
            <>
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm font-medium text-surface-300">Business Profile</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-surface-400">Business Name</label>
                      <input
                        type="text"
                        defaultValue={mockMerchant.businessName}
                        className="w-full rounded-lg border border-surface-700 bg-surface-900 px-3 py-2.5 text-sm text-surface-100 outline-none focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/20"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-surface-400">Business Type</label>
                      <select
                        defaultValue={mockMerchant.businessType}
                        className="w-full rounded-lg border border-surface-700 bg-surface-900 px-3 py-2.5 text-sm text-surface-100 outline-none focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/20"
                      >
                        <option value="cafe">Cafe</option>
                        <option value="restaurant">Restaurant</option>
                        <option value="retail">Retail</option>
                        <option value="salon">Salon</option>
                        <option value="bakery">Bakery</option>
                        <option value="gym">Gym</option>
                        <option value="bar">Bar</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-surface-400">Email</label>
                      <input
                        type="email"
                        defaultValue={mockMerchant.email}
                        className="w-full rounded-lg border border-surface-700 bg-surface-900 px-3 py-2.5 text-sm text-surface-100 outline-none focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/20"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-surface-400">Phone</label>
                      <input
                        type="tel"
                        defaultValue={mockMerchant.phone}
                        className="w-full rounded-lg border border-surface-700 bg-surface-900 px-3 py-2.5 text-sm text-surface-100 outline-none focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/20"
                      />
                    </div>
                    <div className="space-y-1.5 sm:col-span-2">
                      <label className="text-xs font-medium text-surface-400">Website</label>
                      <input
                        type="url"
                        placeholder="https://"
                        className="w-full rounded-lg border border-surface-700 bg-surface-900 px-3 py-2.5 text-sm text-surface-100 outline-none focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/20"
                      />
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <Button variant="default">Save Changes</Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-sm font-medium text-surface-300">Preferences</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-surface-200">Dark Mode</p>
                      <p className="text-xs text-surface-500">Use dark theme across the dashboard</p>
                    </div>
                    <div className="h-6 w-10 rounded-full bg-brand-500 p-0.5 transition-colors">
                      <div className="h-5 w-5 rounded-full bg-white shadow-sm" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-surface-200">Email Notifications</p>
                      <p className="text-xs text-surface-500">Receive email updates about customer activity</p>
                    </div>
                    <div className="h-6 w-10 rounded-full bg-brand-500 p-0.5 transition-colors">
                      <div className="h-5 w-5 rounded-full bg-white shadow-sm" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-surface-200">SMS Notifications</p>
                      <p className="text-xs text-surface-500">Receive SMS alerts for QR scans</p>
                    </div>
                    <div className="h-6 w-10 rounded-full bg-surface-700 p-0.5 transition-colors">
                      <div className="h-5 w-5 rounded-full bg-surface-500 shadow-sm" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </>
          )}

          {activeSection === "locations" && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between text-sm font-medium text-surface-300">
                  <span>Locations</span>
                  <Button variant="outline" size="sm">Add Location</Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {mockMerchant.locations.map((loc) => (
                  <div
                    key={loc.id}
                    className="flex items-center justify-between rounded-lg border border-surface-700/50 p-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-white">{loc.name}</span>
                        <Badge variant={loc.isActive ? "success" : "outline"} size="sm">
                          {loc.isActive ? "Active" : "Inactive"}
                        </Badge>
                      </div>
                      <p className="text-xs text-surface-400">{loc.address}, {loc.city}, {loc.state} {loc.zip}</p>
                      <p className="text-xs text-surface-500">{loc.openTime} - {loc.closeTime} · {loc.phone}</p>
                    </div>
                    <Button variant="ghost" size="sm">Edit</Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {activeSection === "team" && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between text-sm font-medium text-surface-300">
                  <span>Team Members</span>
                  <Button variant="outline" size="sm">Invite Member</Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {mockMerchant.teamMembers.map((member) => (
                  <div
                    key={member.id}
                    className="flex items-center justify-between rounded-lg border border-surface-700/50 p-4"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-brand-300 to-brand-500 text-xs font-bold text-white">
                        {member.name.split(" ").map(n => n[0]).join("")}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">{member.name}</p>
                        <p className="text-xs text-surface-500">{member.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" size="sm" className="capitalize">
                        {member.role}
                      </Badge>
                      <Button variant="ghost" size="sm">Edit</Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {activeSection === "billing" && (
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium text-surface-300">Billing & Plan</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-lg border border-surface-700/50 bg-surface-900/40 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-white">Current Plan</p>
                      <p className="text-xs text-surface-400">Growth Plan · $49/month</p>
                    </div>
                    <Badge variant="success" pulse>Active</Badge>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {[
                    { name: "Starter", price: "$19", features: "Up to 500 customers" },
                    { name: "Growth", price: "$49", features: "Up to 2,000 customers" },
                    { name: "Enterprise", price: "$149", features: "Unlimited customers" },
                  ].map((plan) => (
                    <div
                      key={plan.name}
                      className={`rounded-lg border p-4 ${
                        plan.name === "Growth"
                          ? "border-brand-500/50 bg-brand-500/5"
                          : "border-surface-700/50 bg-surface-900/40"
                      }`}
                    >
                      <p className="text-sm font-semibold text-white">{plan.name}</p>
                      <p className="mt-1 text-2xl font-bold text-white">{plan.price}<span className="text-sm font-normal text-surface-400">/mo</span></p>
                      <p className="mt-1 text-xs text-surface-500">{plan.features}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {activeSection === "api" && (
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium text-surface-300">API Keys</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-lg border border-surface-700/50 bg-surface-900/40 p-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-surface-400">Production API Key</p>
                      <p className="font-mono text-sm text-brand-400">cg_live_••••••••••••••••</p>
                    </div>
                    <Button variant="outline" size="sm">Rotate</Button>
                  </div>
                </div>
                <p className="text-xs text-surface-500">
                  Your API keys are used to authenticate requests to the CustomerGraph API. Keep them secure and never share them publicly.
                </p>
              </CardContent>
            </Card>
          )}

          {activeSection === "notifications" && (
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium text-surface-300">Notification Preferences</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { name: "New QR Scan", desc: "When a customer scans a QR code" },
                  { name: "New Review", desc: "When a customer leaves a review" },
                  { name: "Reward Redeemed", desc: "When a customer redeems a reward" },
                  { name: "Low Points Alert", desc: "When a VIP customer hasn't visited in 30 days" },
                ].map((item) => (
                  <div key={item.name} className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-surface-200">{item.name}</p>
                      <p className="text-xs text-surface-500">{item.desc}</p>
                    </div>
                    <div className="h-6 w-10 rounded-full bg-brand-500 p-0.5 transition-colors">
                      <div className="h-5 w-5 rounded-full bg-white shadow-sm" />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {activeSection === "security" && (
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium text-surface-300">Security Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between rounded-lg border border-surface-700/50 p-4">
                  <div>
                    <p className="text-sm font-medium text-surface-200">Two-Factor Authentication</p>
                    <p className="text-xs text-surface-500">Add an extra layer of security to your account</p>
                  </div>
                  <Button variant="outline" size="sm">Enable</Button>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-surface-700/50 p-4">
                  <div>
                    <p className="text-sm font-medium text-surface-200">Session Management</p>
                    <p className="text-xs text-surface-500">Manage active sessions and devices</p>
                  </div>
                  <Button variant="ghost" size="sm">Manage</Button>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-surface-700/50 p-4">
                  <div>
                    <p className="text-sm font-medium text-surface-200">Audit Logs</p>
                    <p className="text-xs text-surface-500">Track all changes made to your account</p>
                  </div>
                  <Button variant="ghost" size="sm">View Logs</Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
