"use client";

import { useState } from "react";
import { Panel, Seg } from "../interactives/ui";

type Model = "onprem" | "iaas" | "paas" | "saas";
type Owner = "you" | "provider" | "shared";
const LAYERS: { l: string; o: Record<Model, Owner>; tip: string }[] = [
  { l: "Data and its classification", o: { onprem: "you", iaas: "you", paas: "you", saas: "you" }, tip: "Always yours. No provider decides who should see your data." },
  { l: "Identities, accounts and access", o: { onprem: "you", iaas: "you", paas: "you", saas: "you" }, tip: "Always yours: MFA, roles, offboarding. The top cause of cloud breaches." },
  { l: "Endpoints and client devices", o: { onprem: "you", iaas: "you", paas: "you", saas: "you" }, tip: "The laptops and phones that reach the service." },
  { l: "Application code and configuration", o: { onprem: "you", iaas: "you", paas: "you", saas: "shared" }, tip: "In SaaS you still own the settings: sharing, retention, integrations." },
  { l: "Network controls", o: { onprem: "you", iaas: "you", paas: "shared", saas: "provider" }, tip: "Security groups and firewall rules are yours in IaaS." },
  { l: "Operating system and patching", o: { onprem: "you", iaas: "you", paas: "provider", saas: "provider" }, tip: "In IaaS you patch the VM; in PaaS the provider does." },
  { l: "Virtualisation layer", o: { onprem: "you", iaas: "provider", paas: "provider", saas: "provider" }, tip: "Hypervisors are the provider's job in every cloud model." },
  { l: "Physical hosts, network and datacentre", o: { onprem: "you", iaas: "provider", paas: "provider", saas: "provider" }, tip: "Guards, power, cooling, hardware disposal." },
];
const STYLE: Record<Owner, string> = {
  you: "bg-accent/20 text-ink ring-accent/50",
  shared: "bg-amber-400/15 text-ink ring-amber-400/40",
  provider: "bg-surface-2 text-muted ring-line",
};
const LABEL: Record<Owner, string> = { you: "You", shared: "Shared", provider: "Provider" };
const EX: Record<Model, string> = {
  onprem: "Your own servers in your own building.",
  iaas: "Virtual machines: AWS EC2, Azure VMs, Google Compute Engine.",
  paas: "Managed platforms: App Service, Cloud Run, managed databases.",
  saas: "Finished apps: Microsoft 365, Google Workspace, Salesforce.",
};

export default function SharedResponsibility() {
  const [m, setM] = useState<Model>("iaas");
  const [tip, setTip] = useState(LAYERS[1].tip);
  const mine = LAYERS.filter((x) => x.o[m] !== "provider").length;

  return (
    <Panel footer={<span>Simplified from the providers’ published shared responsibility models; the exact split varies by service, so always read the one for the service you use.</span>}>
      <div className="space-y-3 p-1 sm:p-2">
        <Seg label="Service model" value={m} options={[{ v: "onprem", l: "On-premises" }, { v: "iaas", l: "IaaS" }, { v: "paas", l: "PaaS" }, { v: "saas", l: "SaaS" }]} onChange={setM} />
        <p className="text-xs text-muted">
          {EX[m]} You are responsible for <span className="font-semibold text-accent-fg">{mine} of {LAYERS.length}</span> layers.
        </p>
        <ul className="space-y-1.5">
          {LAYERS.map((x) => (
            <li key={x.l}>
              <button type="button" onClick={() => setTip(x.tip)} onMouseEnter={() => setTip(x.tip)} className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-sm ring-1 ring-inset transition ${STYLE[x.o[m]]}`}>
                <span>{x.l}</span>
                <span className="shrink-0 text-[11px] font-semibold uppercase tracking-wider">{LABEL[x.o[m]]}</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="rounded-lg bg-surface-2 px-3 py-2 text-sm text-ink-2" aria-live="polite">
          {tip}
        </p>
      </div>
    </Panel>
  );
}
