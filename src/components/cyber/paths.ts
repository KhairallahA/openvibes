import { L, type Link } from "./links";

export type PathId = "soc" | "pentest" | "appsec" | "cloud" | "grc" | "dfir" | "ai";
export type Stage = { title: string; weeks: string; learn: string[]; resources: Link[]; labs: Link[]; milestone: string };
export type CareerPath = { id: PathId; name: string; icon: string; tagline: string; day: string; roles: string; stages: Stage[] };

const st = (title: string, weeks: string, learn: string[], resources: Link[], labs: Link[], milestone: string): Stage => ({ title, weeks, learn, resources, labs, milestone });

export const PATHS: CareerPath[] = [
  {
    id: "soc",
    name: "SOC analyst / blue team",
    icon: "🛡",
    tagline: "Watch, detect and respond. The most common first job in security.",
    day: "Triage alerts in a SIEM, decide real or false positive, investigate with logs and EDR, escalate and write up what happened.",
    roles: "SOC analyst (tier 1–3), detection engineer, threat hunter",
    stages: [
      st("IT foundations", "4–6 weeks", ["TCP/IP, DNS, HTTP, ports and subnets", "Linux shell, permissions, processes, logs", "Windows processes, services, users and Event Viewer"], [L.netacad, L.linuxJourney, L.mslearn], [L.bandit, L.thm], "Open a capture in Wireshark and explain a full TCP handshake, DNS lookup and HTTP request in your own words."),
      st("Security fundamentals", "3–4 weeks", ["CIA triad, risk, threats, controls", "Defence in depth and least privilege", "NIST CSF 2.0 and the CIS Controls"], [L.ibm, L.nistCsf, L.cis], [L.letsdefend], "Map ten CIS safeguards onto your own home network and note which ones you meet."),
      st("Logs and SIEM", "4–6 weeks", ["Windows Security event IDs and Sysmon", "Linux auth logs and journald", "Parsing, normalising and searching logs in a SIEM"], [L.wazuhDocs, L.elastic, L.events], [L.letsdefend, L.btlo], "Run Wazuh (free) in a home lab and fire an alert on five failed logons in two minutes."),
      st("Network monitoring", "3–4 weeks", ["Reading packets in Wireshark", "Zeek connection logs and Suricata alerts", "Spotting beaconing, odd DNS and data exfiltration"], [L.wiresharkDocs, L.zeek, L.suricata], [L.pcaps, L.cyberdefenders], "Investigate a public sample capture and write a one-page report: what happened, evidence, what to block."),
      st("Detection and threat intel", "4–6 weeks", ["MITRE ATT&CK tactics and techniques", "Writing Sigma rules", "Indicators vs behaviours (pyramid of pain)"], [L.attack, L.sigma, L.misp], [L.atomic, L.sigmaRepo], "Write three Sigma rules, trigger them safely with Atomic Red Team tests in your own lab, and tune out the false positives."),
      st("Incident response and job-ready", "4 weeks", ["NIST SP 800-61 Rev. 3 and the CSF 2.0 functions", "Case notes, timelines and reports", "Interview prep: walk through an alert out loud"], [L.sp80061, L.tabletop, L.thehive], [L.btlo, L.cyberdefenders], "Run a CISA tabletop scenario with friends and publish the incident report in your portfolio. Optional cert: Security+, SC-900 or BTL1."),
    ],
  },
  {
    id: "pentest",
    name: "Penetration tester / ethical hacker",
    icon: "🗝",
    tagline: "Find weaknesses before criminals do, with written permission.",
    day: "Agree scope, enumerate systems, test for weaknesses inside the rules of engagement, prove impact safely and write a report developers can act on.",
    roles: "Junior pentester, red team operator, vulnerability analyst",
    stages: [
      st("Foundations and scripting", "6–8 weeks", ["Networking and Linux to a confident level", "Windows basics and PowerShell", "Bash and Python for automating boring work"], [L.linuxJourney, L.tlcl, L.netacad], [L.bandit, L.cmd, L.sad], "Finish Bandit level 20 and keep notes on every command you learned."),
      st("Methodology, law and ethics", "1–2 weeks", ["Scope, rules of engagement and written authorisation", "Testing methodology, from recon to report", "Why testing without permission is a crime"], [L.wstg, L.disclose], [L.thm], "Write a one-page rules-of-engagement document for your own home lab."),
      st("Recon and enumeration", "3–4 weeks", ["What a port scan really tells you", "Service and version identification", "Building an attack-surface inventory"], [L.nmapBook], [L.htba, L.thm], "Scan only your own lab, list every open service and say how you would harden each one."),
      st("Web application testing", "6–8 weeks", ["HTTP, sessions and the OWASP Top 10", "Intercepting proxies (Burp Community, ZAP)", "Access control, injection and auth flaws, in labs"], [L.psa, L.burp, L.zap], [L.juice, L.dvwa], "Finish the Apprentice labs in five Web Security Academy topics."),
      st("Windows and Active Directory (lab only)", "6–8 weeks", ["Domains, Kerberos, NTLM and Group Policy", "Common AD misconfiguration classes and their fixes", "Attack-path thinking and tiered admin"], [L.adOverview, L.paw, L.bloodhound], [L.evalcenter, L.htba], "Build a two-VM AD lab from free evaluation media, introduce three misconfigurations, find them, then fix them."),
      st("Reporting and certification", "4 weeks", ["Severity with CVSS", "Executive summary vs technical findings", "Remediation advice developers will follow"], [L.cvss, L.pjpt, L.ejpt, L.oscp], [L.vulnhub, L.msf2], "Write a professional report for one lab VM you own: summary, findings, evidence, fixes."),
    ],
  },
  {
    id: "appsec",
    name: "Web and application security",
    icon: "🧩",
    tagline: "Make software secure by design: code review, testing, DevSecOps.",
    day: "Review designs and pull requests, run SAST and dependency scans, help developers fix bugs, threat model new features and run the bug bounty programme.",
    roles: "AppSec engineer, product security engineer, security champion, bug bounty hunter",
    stages: [
      st("How the web works", "3–4 weeks", ["HTTP requests, headers, cookies and sessions", "Same-origin policy, CORS and browsers", "How a login and a session really work"], [L.hacker101, L.hacksplaining], [L.cylab], "Open DevTools on a site you use and explain every header in one request and response."),
      st("OWASP Top 10 in depth", "6–8 weeks", ["Access control, injection, misconfiguration", "Crypto and authentication failures", "Supply chain and integrity failures"], [L.top10, L.psa], [L.juice, L.webgoat], "Complete thirty Web Security Academy labs and write a short note per vulnerability class: cause, fix, test."),
      st("Secure code review", "4 weeks", ["Reading code for trust boundaries", "SAST tools and triaging false positives", "Secure defaults from the cheat sheets and ASVS"], [L.cheats, L.asvs, L.semgrep], [L.banditPy], "Run Semgrep on an open source project, triage the findings and explain which ones are real."),
      st("APIs and modern apps", "3–4 weeks", ["OWASP API Security Top 10", "OAuth 2.0, OpenID Connect and tokens", "Threat modelling a new feature"], [L.api, L.dragon, L.tmCheat], [L.psa], "Threat model a small API in Threat Dragon with STRIDE and list the mitigations."),
      st("Supply chain and DevSecOps", "3–4 weeks", ["Dependencies, SBOMs and SCA", "Secret scanning and pre-commit hooks", "Build integrity: SLSA and signing"], [L.trivy, L.gitleaks, L.slsa, L.sigstore], [L.dtrack], "Add Semgrep, Gitleaks and Trivy to a CI pipeline on your own repo and fail the build on high findings."),
      st("Bug bounty and career", "ongoing", ["Programme scope and safe harbour", "Writing a clear, reproducible report", "Coordinated disclosure"], [L.bcu, L.bughunters, L.disclose], [L.hacker101ctf], "Publish three lab write-ups, then report only to a programme whose published scope explicitly covers your target."),
    ],
  },
  {
    id: "cloud",
    name: "Cloud security",
    icon: "☁",
    tagline: "Secure AWS, Azure and Google Cloud: identity, configuration, containers.",
    day: "Review IAM and network designs, fix posture findings, write guardrails as code, investigate cloud alerts and help teams ship securely.",
    roles: "Cloud security engineer, DevSecOps engineer, cloud security architect",
    stages: [
      st("Cloud fundamentals", "4 weeks", ["Compute, storage, networking and regions", "The shared responsibility model", "Infrastructure as code basics"], [L.skillbuilder, L.msLearnAll, L.gskills], [L.killercoda], "Deploy a static site with least-privilege permissions and a billing alert set to a small amount."),
      st("Identity and access", "3–4 weeks", ["IAM users, roles, policies and federation", "MFA, conditional access and break-glass accounts", "Why wildcards in policies are dangerous"], [L.awsdocs, L.entra, L.shared], [L.kodekloud], "Audit the IAM in your own account, remove every wildcard you do not need and document why."),
      st("Posture and configuration", "3–4 weeks", ["CIS Benchmarks for cloud", "Public buckets, open security groups, logging gaps", "Cloud security posture scanning"], [L.cisBench, L.prowler, L.mcsb], [L.cloudgoat], "Scan your own account with Prowler and fix the top ten findings."),
      st("Containers and Kubernetes", "4 weeks", ["Image scanning and minimal base images", "Kubernetes RBAC, network policies, pod security", "Runtime detection"], [L.k8s, L.trivy, L.falco], [L.killercoda, L.kodekloud], "Scan an image with Trivy, fix its critical findings, and run a Falco rule in a practice cluster."),
      st("Cloud logging and detection", "3–4 weeks", ["Audit logs (CloudTrail, Activity Log, Cloud Audit Logs)", "Alerting on risky identity events", "Cloud incident response basics"], [L.gcpbp, L.mcsb, L.attack], [L.cloudgoat], "Alert on any root or global-admin sign-in and on a policy change, then test both."),
      st("Certification and portfolio", "4–8 weeks", ["Pick one provider and go deep", "Document guardrails as code", "Explain trade-offs in interviews"], [L.awsSec, L.az500, L.gcpSec], [L.skillbuilder], "Publish an IaC repo with security guardrails and a README that explains every control."),
    ],
  },
  {
    id: "grc",
    name: "GRC: governance, risk and compliance",
    icon: "📋",
    tagline: "Turn security into decisions: risk, policy, audits and frameworks.",
    day: "Run risk assessments, map controls to frameworks, collect audit evidence, review vendors and explain risk to leadership in plain language.",
    roles: "GRC analyst, security risk analyst, compliance analyst, security auditor",
    stages: [
      st("Security and business foundations", "3 weeks", ["CIA triad, threats and controls", "Risk = likelihood × impact", "Who owns risk in a company"], [L.ibm, L.nistCsf, L.nice], [L.thm], "Explain the six CSF 2.0 functions to a non-technical friend in five minutes."),
      st("Frameworks and controls", "4–6 weeks", ["NIST CSF 2.0 and SP 800-53", "CIS Controls and implementation groups", "ISO/IEC 27001 structure (the standard itself is paid)"], [L.sp80053, L.cis, L.cpg], [L.cis], "Build a crosswalk spreadsheet mapping twenty CIS safeguards to CSF 2.0 categories."),
      st("Risk assessment", "3–4 weeks", ["Assets, threats, vulnerabilities and likelihood", "Qualitative vs quantitative risk", "Risk treatment: avoid, reduce, transfer, accept"], [L.sp80030], [L.tabletop], "Write a risk register for a fictional 50-person company with fifteen risks, owners and treatments."),
      st("Policy, audit and vendors", "3–4 weeks", ["Writing policies people follow", "Evidence collection and control testing", "Third-party and cloud vendor risk"], [L.ccm, L.privacy], [L.cis], "Write an access control policy and an acceptable use policy, each under two pages."),
      st("Incident and continuity", "2–3 weeks", ["Incident response governance", "Business continuity and disaster recovery", "Tabletop exercises"], [L.sp80061, L.tabletop], [L.tabletop], "Facilitate a tabletop and write the after-action report with owners and deadlines."),
      st("Certification and portfolio", "4–8 weeks", ["Entry certs vs experience-based certs", "Talking about risk in interviews", "Building a GRC portfolio"], [L.secplus, L.sc900, L.googleCert], [L.ibm], "Publish your risk register, policies and crosswalk as a portfolio (fictional company, no real data)."),
    ],
  },
  {
    id: "dfir",
    name: "Digital forensics and incident response",
    icon: "🔍",
    tagline: "Work out exactly what happened, prove it, and help recover.",
    day: "Collect evidence without changing it, build timelines from disk, memory and logs, analyse suspicious files in a sandbox and write findings that hold up.",
    roles: "DFIR analyst, incident responder, malware analyst, forensic examiner",
    stages: [
      st("Operating system internals", "4–6 weeks", ["Windows processes, registry, services and scheduled tasks", "Linux file system and logs", "What normal looks like"], [L.sysinternals, L.winsec, L.linuxJourney], [L.sad], "Document every normal process on a clean Windows VM with Process Explorer."),
      st("Incident response process", "2–3 weeks", ["NIST SP 800-61 Rev. 3", "Order of volatility and chain of custody", "Containment choices and their trade-offs"], [L.sp80061, L.sp80086], [L.letsdefend], "Write a phishing-incident playbook: triggers, steps, owners and evidence to keep."),
      st("Disk and artefact forensics", "4–6 weeks", ["Disk images and hashing evidence", "Windows artefacts and event logs", "Super-timelines"], [L.autopsy, L.hayabusa, L.chainsaw], [L.cyberdefenders, L.btlo], "Build a timeline from a practice disk image and answer every challenge question with evidence."),
      st("Memory forensics", "3–4 weeks", ["Why RAM holds the truth", "Process trees, network connections, injected code", "Volatility workflows"], [L.volatility], [L.cyberdefenders], "Identify the malicious process in a memory challenge and explain how you proved it."),
      st("Malware analysis basics", "4–6 weeks", ["Building an isolated analysis VM", "Static: hashes, strings, capabilities, YARA", "Dynamic: sandbox behaviour, then Ghidra basics"], [L.remnux, L.flarevm, L.capa, L.yara, L.ghidra], [L.bazaar], "In an isolated, snapshotted VM, triage one sample and write a YARA rule that matches it and not clean files."),
      st("Threat hunting and reporting", "ongoing", ["Hypothesis-driven hunting with ATT&CK", "Endpoint collection at scale", "Writing for executives and for engineers"], [L.attack, L.velociraptor], [L.btlo, L.cyberdefenders], "Publish a hunt write-up: hypothesis, data, queries, result, and the detection you added."),
    ],
  },
  {
    id: "ai",
    name: "AI and LLM security",
    icon: "🤖",
    tagline: "The newest path: secure models, RAG apps and AI agents.",
    day: "Threat model AI features, test LLM apps for prompt injection and data leaks, harden agent permissions and help write AI security policy.",
    roles: "AI security engineer, AI red teamer, ML security researcher, AppSec engineer with an AI focus",
    stages: [
      st("How LLM apps work", "3–4 weeks", ["Tokens, context windows, system prompts", "RAG, embeddings and vector stores", "Tools, agents and where the trust boundaries sit"], [L.genai, L.airmf], [L.cylab], "Build a tiny RAG app locally and draw its data-flow diagram."),
      st("The AI threat landscape", "3 weeks", ["OWASP Top 10 for LLM apps (2025)", "MITRE ATLAS tactics", "Why classic AppSec still applies"], [L.llmTop10, L.atlas], [L.gandalf], "Map your RAG app against all ten LLM risks and note one mitigation for each."),
      st("Prompt injection and output handling", "3–4 weeks", ["Direct vs indirect prompt injection", "Why filters alone fail", "Least privilege, human approval and output encoding"], [L.llmTop10, L.cheats], [L.gandalf], "Play Gandalf, then write up which defence each level used and why it failed."),
      st("Testing AI systems", "3–4 weeks", ["Automated probing of models you own", "Measuring, triaging and reporting results", "Evaluation vs red teaming"], [L.garak, L.pyrit], [L.garak], "Run garak against a local open model you control and triage the top findings."),
      st("Securing the AI pipeline", "3–4 weeks", ["Model and dataset supply chain", "Data poisoning and model theft", "Logging, rate limits and cost controls"], [L.sigstore, L.slsa, L.atlas], [L.dragon], "Threat model an AI agent with STRIDE plus ATLAS and list the permissions you would remove."),
      st("Governance and career", "ongoing", ["NIST AI RMF functions", "AI policy and acceptable use", "Combining AppSec skills with AI knowledge"], [L.airmf, L.genai], [L.psa], "Write an AI risk assessment for a chatbot feature, with risks, owners and controls."),
    ],
  },
];

export type PickQ = { q: string; options: { l: string; w: Partial<Record<PathId, number>> }[] };
export const PICKER: PickQ[] = [
  { q: "Which sounds most fun on a Tuesday afternoon?", options: [
    { l: "Hunting through logs for the one odd event", w: { soc: 3, dfir: 2 } },
    { l: "Finding the hole in an app before anyone else does", w: { pentest: 3, appsec: 2 } },
    { l: "Designing a system so the hole never exists", w: { appsec: 3, cloud: 2 } },
    { l: "Explaining risk to a room of managers", w: { grc: 3 } },
  ] },
  { q: "How do you feel about writing code?", options: [
    { l: "I enjoy it and want to code a lot", w: { appsec: 3, cloud: 2, ai: 2 } },
    { l: "Scripts are fine; I like automating things", w: { soc: 2, pentest: 2, dfir: 2, cloud: 1 } },
    { l: "I'd rather not code much", w: { grc: 3, soc: 1 } },
  ] },
  { q: "Pick a puzzle", options: [
    { l: "A crime scene: what happened, in what order?", w: { dfir: 3, soc: 1 } },
    { l: "A locked door: how could someone get in?", w: { pentest: 3 } },
    { l: "A chatbot: can it be tricked into leaking data?", w: { ai: 3, appsec: 1 } },
    { l: "A spreadsheet of 200 controls: which ones matter?", w: { grc: 3 } },
    { l: "A cloud account: who can do what?", w: { cloud: 3 } },
  ] },
  { q: "What is your background right now?", options: [
    { l: "Brand new to tech", w: { soc: 2, grc: 2 } },
    { l: "IT support, sysadmin or networking", w: { soc: 2, cloud: 2, dfir: 1, pentest: 1 } },
    { l: "Software developer", w: { appsec: 3, ai: 2, cloud: 1 } },
    { l: "Data or machine learning", w: { ai: 3, soc: 1 } },
    { l: "Business, audit, law or management", w: { grc: 3 } },
  ] },
  { q: "How do you handle pressure?", options: [
    { l: "Love it: give me the 2 a.m. incident", w: { dfir: 3, soc: 2 } },
    { l: "Fine in bursts, but I prefer planned work", w: { appsec: 2, cloud: 2, pentest: 2, ai: 1 } },
    { l: "I prefer steady, predictable work", w: { grc: 3, appsec: 1 } },
  ] },
  { q: "What would you most like on your portfolio?", options: [
    { l: "Detection rules and incident write-ups", w: { soc: 3, dfir: 1 } },
    { l: "Lab write-ups and a pentest report", w: { pentest: 3 } },
    { l: "A secure CI pipeline and code fixes", w: { appsec: 3, cloud: 1 } },
    { l: "Infrastructure-as-code with guardrails", w: { cloud: 3 } },
    { l: "A risk register and policies", w: { grc: 3 } },
    { l: "An AI red-team report", w: { ai: 3 } },
  ] },
  { q: "How much hands-on time per week can you give?", options: [
    { l: "Under 5 hours", w: { grc: 2, soc: 1 } },
    { l: "5–10 hours", w: { soc: 2, appsec: 1, cloud: 1, ai: 1 } },
    { l: "10+ hours", w: { pentest: 2, dfir: 2, appsec: 1, cloud: 1 } },
  ] },
  { q: "Which headline grabs you?", options: [
    { l: "“Ransomware gang hits hospital”", w: { dfir: 2, soc: 2 } },
    { l: "“Millions of records exposed by a misconfigured bucket”", w: { cloud: 3 } },
    { l: "“Critical bug found in a popular library”", w: { appsec: 3, pentest: 1 } },
    { l: "“AI agent tricked into emailing secrets”", w: { ai: 3 } },
    { l: "“New regulation fines companies for weak security”", w: { grc: 3 } },
  ] },
];

export const SHORT: Record<PathId, string> = { soc: "SOC / blue team", pentest: "Pentester", appsec: "AppSec", cloud: "Cloud", grc: "GRC", dfir: "DFIR", ai: "AI security" };
