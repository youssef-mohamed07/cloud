"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import type { DiagramKey } from "@/lib/types";
import { cn } from "@/lib/cn";

const accentClasses: Record<string, string> = {
  blue: "border-blue-400/40 bg-blue-500/10 text-blue-100 shadow-[0_0_25px_-8px_rgba(59,130,246,0.6)]",
  cyan: "border-cyan-400/40 bg-cyan-500/10 text-cyan-100 shadow-[0_0_25px_-8px_rgba(34,211,238,0.6)]",
  purple:
    "border-purple-400/40 bg-purple-500/10 text-purple-100 shadow-[0_0_25px_-8px_rgba(168,85,247,0.6)]",
  slate: "border-white/15 bg-white/5 text-slate-200",
};

function Node({
  children,
  accent = "slate",
  className,
  delay = 0,
}: {
  children: ReactNode;
  accent?: keyof typeof accentClasses;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
      className={cn(
        "rounded-xl border px-4 py-3 text-center text-sm font-medium backdrop-blur-sm",
        accentClasses[accent],
        className
      )}
    >
      {children}
    </motion.div>
  );
}

function Arrow({ vertical }: { vertical?: boolean }) {
  return (
    <div
      className={cn(
        "flex items-center justify-center text-cyan-400/60",
        vertical ? "py-1" : "px-1"
      )}
    >
      <span className="text-lg">{vertical ? "↓" : "→"}</span>
    </div>
  );
}

function Stack({ items, accent }: { items: string[]; accent: keyof typeof accentClasses }) {
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      {items.map((item, i) => (
        <Node key={item} accent={accent} delay={i * 0.08}>
          {item}
        </Node>
      ))}
    </div>
  );
}

function ServerHypervisorVM() {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex flex-wrap items-end justify-center gap-3">
        {["VM 1", "VM 2", "VM 3"].map((vm, i) => (
          <Node key={vm} accent="purple" delay={i * 0.1} className="w-24">
            <span className="block text-xs text-purple-200/70">Guest OS</span>
            {vm}
          </Node>
        ))}
      </div>
      <Arrow vertical />
      <Node accent="cyan" className="w-full max-w-md">
        Hypervisor / VMM
        <span className="mt-0.5 block text-xs text-cyan-200/70">
          Allocates CPU · Memory · I/O
        </span>
      </Node>
      <Arrow vertical />
      <Node accent="blue" className="w-full max-w-md">
        Physical Server (Hardware)
        <span className="mt-0.5 block text-xs text-blue-200/70">CPU · RAM · NIC · Disk</span>
      </Node>
    </div>
  );
}

function SanArchitecture() {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex flex-wrap justify-center gap-3">
        <Node accent="blue" className="w-32">
          Server + HBA
        </Node>
        <Node accent="blue" className="w-32">
          Server + HBA
        </Node>
      </div>
      <Arrow vertical />
      <Node accent="cyan" className="w-full max-w-sm">
        FC Switch / Director (Fabric)
        <span className="mt-0.5 block text-xs text-cyan-200/70">Zoning · Routing</span>
      </Node>
      <Arrow vertical />
      <div className="flex flex-wrap justify-center gap-3">
        <Node accent="purple" className="w-32">
          Storage Array
          <span className="block text-xs text-purple-200/70">LUNs</span>
        </Node>
        <Node accent="purple" className="w-32">
          Storage Array
          <span className="block text-xs text-purple-200/70">LUNs</span>
        </Node>
      </div>
    </div>
  );
}

function NetworkTopology() {
  return (
    <div className="flex flex-col items-center gap-3">
      <Node accent="purple" className="w-48">
        Core / Aggregation
      </Node>
      <Arrow vertical />
      <div className="flex flex-wrap justify-center gap-6">
        {["Rack A · ToR", "Rack B · ToR", "Rack C · ToR"].map((r, i) => (
          <div key={r} className="flex flex-col items-center gap-2">
            <Node accent="cyan" delay={i * 0.1} className="w-28">
              {r}
            </Node>
            <div className="flex flex-col gap-1">
              {["Server", "Server", "Server"].map((s, j) => (
                <Node key={j} accent="blue" delay={i * 0.1 + j * 0.05} className="w-24 py-1.5 text-xs">
                  {s}
                </Node>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function RaidLevels() {
  const levels = [
    { name: "RAID 0", desc: "Striping", note: "No redundancy", accent: "cyan" as const },
    { name: "RAID 1", desc: "Mirroring", note: "1 disk fault", accent: "blue" as const },
    { name: "RAID 3", desc: "Stripe + parity disk", note: "1 disk fault", accent: "purple" as const },
    { name: "RAID 5", desc: "Distributed parity", note: "1 disk fault", accent: "cyan" as const },
    { name: "RAID 6", desc: "Double parity", note: "2 disk faults", accent: "blue" as const },
    { name: "RAID 1+0", desc: "Mirror + stripe", note: "Speed + safety", accent: "purple" as const },
  ];
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      {levels.map((l, i) => (
        <Node key={l.name} accent={l.accent} delay={i * 0.08}>
          <span className="block text-base font-semibold">{l.name}</span>
          <span className="mt-1 block text-xs opacity-80">{l.desc}</span>
          <span className="mt-1 block text-[10px] opacity-60">{l.note}</span>
        </Node>
      ))}
    </div>
  );
}

function IscsiStack() {
  return (
    <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-stretch sm:justify-center">
      <div className="flex flex-1 flex-col items-center gap-2">
        <span className="text-xs uppercase tracking-widest text-slate-500">Initiator (Host)</span>
        <Stack items={["SCSI Commands", "iSCSI Layer", "TCP", "IP", "Ethernet NIC"]} accent="cyan" />
      </div>
      <div className="flex items-center justify-center">
        <span className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-xs text-cyan-200">
          IP Network
        </span>
      </div>
      <div className="flex flex-1 flex-col items-center gap-2">
        <span className="text-xs uppercase tracking-widest text-slate-500">Target (Storage)</span>
        <Stack items={["Ethernet NIC", "IP", "TCP", "iSCSI Layer", "SCSI Commands"]} accent="purple" />
      </div>
    </div>
  );
}

function FcoeStack() {
  return (
    <div className="flex flex-col items-center gap-2">
      <Node accent="purple" className="w-full max-w-xs">
        SCSI / Upper Layers
      </Node>
      <Arrow vertical />
      <Node accent="cyan" className="w-full max-w-xs">
        Fibre Channel (FC-2/3/4)
      </Node>
      <Arrow vertical />
      <Node accent="blue" className="w-full max-w-md">
        FCoE Encapsulation
        <span className="mt-0.5 block text-xs text-blue-200/70">FC frame inside Ethernet</span>
      </Node>
      <Arrow vertical />
      <Node accent="slate" className="w-full max-w-md">
        Lossless Ethernet (DCB: PFC · ETS · DCBX)
      </Node>
    </div>
  );
}

function ClosNetwork() {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex gap-4">
        {["Spine 1", "Spine 2", "Spine 3"].map((s, i) => (
          <Node key={s} accent="purple" delay={i * 0.08} className="w-24">
            {s}
          </Node>
        ))}
      </div>
      <div className="text-cyan-400/50">⇅ full mesh ⇅</div>
      <div className="flex flex-wrap justify-center gap-4">
        {["Leaf 1", "Leaf 2", "Leaf 3", "Leaf 4"].map((l, i) => (
          <Node key={l} accent="cyan" delay={i * 0.08} className="w-24">
            {l}
          </Node>
        ))}
      </div>
      <p className="text-center text-xs text-slate-500">
        Every leaf connects to every spine → many equal-cost paths (great for East-West traffic)
      </p>
    </div>
  );
}

function ControlLayer() {
  return (
    <div className="flex flex-col items-center gap-2">
      <Node accent="purple" className="w-full max-w-md">
        Unified Manager
        <span className="mt-0.5 block text-xs text-purple-200/70">Single pane of glass</span>
      </Node>
      <Arrow vertical />
      <div className="grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
        <Node accent="cyan">
          Compute
          <span className="mt-0.5 block text-xs opacity-70">Hyperthreading · Dynamic Memory</span>
        </Node>
        <Node accent="blue">
          Storage
          <span className="mt-0.5 block text-xs opacity-70">Tiering · Thin/Thick</span>
        </Node>
        <Node accent="purple">
          Network
          <span className="mt-0.5 block text-xs opacity-70">Teaming · Multipathing</span>
        </Node>
      </div>
      <Arrow vertical />
      <Node accent="slate" className="w-full max-w-md">
        Resource Discovery → Grading (Gold/Silver/Bronze) → Provisioning
      </Node>
    </div>
  );
}

const diagrams: Record<DiagramKey, () => ReactNode> = {
  "server-hypervisor-vm": ServerHypervisorVM,
  "san-architecture": SanArchitecture,
  "network-topology": NetworkTopology,
  "raid-levels": RaidLevels,
  "iscsi-stack": IscsiStack,
  "fcoe-stack": FcoeStack,
  "clos-network": ClosNetwork,
  "control-layer": ControlLayer,
};

export function Diagram({ diagramKey }: { diagramKey: DiagramKey }) {
  const Comp = diagrams[diagramKey];
  if (!Comp) return null;
  return (
    <div className="glass rounded-2xl p-6 sm:p-8">
      <Comp />
    </div>
  );
}
