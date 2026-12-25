"use client";

import React from "react";
import Link from "next/link";
import { AppLayout } from "@/components/layout/AppLayout";
import { ShieldCheck, Users, Settings, Activity, KeyRound } from "lucide-react";

export default function SuperAdminPage() {
  const cards = [
    {
      title: "Users Management",
      description: "Manage system users, accounts, and access status.",
      href: "/users",
      icon: Users,
    },
    {
      title: "Roles & Permissions",
      description: "Configure RBAC roles and module-level permissions.",
      href: "/roles-permissions",
      icon: KeyRound,
    },
    {
      title: "System Settings",
      description: "Configure core system, company, and tax settings.",
      href: "/settings/system",
      icon: Settings,
    },
    {
      title: "Activity Logs",
      description: "Audit user actions and system security incidents.",
      href: "/activity-logs",
      icon: Activity,
    },
  ];

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Super Admin</h1>
            <p className="text-sm text-muted-foreground">
              System-wide administration, access control, and configuration.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.href}
                href={card.href}
                className="p-5 rounded-xl border bg-card hover:border-primary/50 transition-colors flex items-start gap-4"
              >
                <div className="p-2.5 rounded-lg bg-muted text-foreground">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-semibold text-base">{card.title}</h2>
                  <p className="text-sm text-muted-foreground mt-1">{card.description}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </AppLayout>
  );
}
