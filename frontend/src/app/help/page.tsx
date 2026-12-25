"use client";

import React from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { HelpCircle, BookOpen, ShoppingCart, Package, Wrench, FileText } from "lucide-react";

export default function HelpDocsPage() {
  const guides = [
    {
      title: "Point of Sale (POS)",
      description: "Open shifts, scan barcodes, process payments, and print receipts.",
      icon: ShoppingCart,
    },
    {
      title: "Inventory & Stock",
      description: "Manage products, multi-warehouse stock transfers, and cycle counts.",
      icon: Package,
    },
    {
      title: "CRM & Field Service",
      description: "Track deals, installation projects, and maintenance tickets.",
      icon: Wrench,
    },
    {
      title: "Quotations & Finance",
      description: "Create A4 quotations, tax invoices, and review financial reports.",
      icon: FileText,
    },
  ];

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
            <HelpCircle className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Help & Documentation</h1>
            <p className="text-sm text-muted-foreground">
              Quick guides and module references for Prime ERP Suite.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {guides.map((guide) => {
            const Icon = guide.icon;
            return (
              <div
                key={guide.title}
                className="p-5 rounded-xl border bg-card flex items-start gap-4"
              >
                <div className="p-2.5 rounded-lg bg-muted text-foreground">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-semibold text-base">{guide.title}</h2>
                  <p className="text-sm text-muted-foreground mt-1">{guide.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="p-5 rounded-xl border bg-card flex items-center gap-3 text-sm text-muted-foreground">
          <BookOpen className="w-5 h-5 text-primary shrink-0" />
          <span>
            Need technical support? Contact <strong className="text-foreground">primenext.ts@gmail.com</strong>
          </span>
        </div>
      </div>
    </AppLayout>
  );
}
