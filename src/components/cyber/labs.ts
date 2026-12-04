export type Focus = "linux" | "web" | "blue" | "forensics" | "network" | "crypto" | "binary" | "cloud" | "ai" | "general";
export type Lab = { id: string; name: string; url: string; level: 1 | 2 | 3; focus: Focus[]; cost: "free" | "free tier" | "self-hosted"; where: "browser" | "vm"; note: string };

export const FOCUS_LABEL: Record<Focus, string> = { linux: "Linux", web: "Web", blue: "Blue team / SOC", forensics: "Forensics", network: "Networking", crypto: "Crypto", binary: "Binary / low level", cloud: "Cloud", ai: "AI / LLM", general: "Mixed CTF" };
export const COST_LABEL = { free: "Free", "free tier": "Free tier + paid", "self-hosted": "Free, run it yourself" } as const;

const lab = (id: string, name: string, url: string, level: 1 | 2 | 3, focus: Focus[], cost: Lab["cost"], where: Lab["where"], note: string): Lab => ({ id, name, url, level, focus, cost, where, note });

/** Only legal practice targets: platforms built for training, or deliberately vulnerable apps you run on your own machine. */
export const LABS: Lab[] = [
  lab("bandit", "OverTheWire Bandit", "https://overthewire.org/wargames/bandit/", 1, ["linux"], "free", "browser", "SSH wargame for total beginners. You learn the Linux shell one level at a time."),
  lab("cmd", "CMD Challenge", "https://cmdchallenge.com/", 1, ["linux"], "free", "browser", "One-line shell puzzles solved right in the browser."),
  lab("sad", "SadServers", "https://sadservers.com/", 2, ["linux"], "free", "browser", "Fix broken Linux servers against the clock."),
  lab("pico", "CyLab Security Academy (picoCTF)", "https://picoctf.org/", 1, ["general", "web", "crypto", "forensics"], "free", "browser", "Carnegie Mellon's free platform with beginner-friendly challenges."),
  lab("thm", "TryHackMe (free rooms)", "https://tryhackme.com/", 1, ["general", "web", "blue", "network"], "free tier", "browser", "Guided rooms in the browser. Many rooms are free; others need a subscription."),
  lab("htba", "Hack The Box Academy", "https://academy.hackthebox.com/", 2, ["general", "web", "blue"], "free tier", "browser", "Structured modules; some fundamentals are free, the rest are paid."),
  lab("psa", "PortSwigger Web Security Academy", "https://portswigger.net/web-security", 2, ["web"], "free", "browser", "The best free web labs: hundreds of labs from Apprentice to Expert."),
  lab("h101", "Hacker101 CTF", "https://ctf.hacker101.com/", 2, ["web"], "free", "browser", "Free web CTF with the Hacker101 video class alongside."),
  lab("juice", "OWASP Juice Shop", "https://owasp.org/www-project-juice-shop/", 1, ["web"], "self-hosted", "vm", "A modern insecure web shop you run locally, with a challenge scoreboard."),
  lab("webgoat", "OWASP WebGoat", "https://owasp.org/www-project-webgoat/", 1, ["web"], "self-hosted", "vm", "Lessons plus exercises that explain each flaw as you go."),
  lab("dvwa", "DVWA", "https://github.com/digininja/DVWA", 1, ["web"], "self-hosted", "vm", "Classic vulnerable PHP app with low, medium and high levels so you can compare defences."),
  lab("hts", "HackThisSite", "https://www.hackthissite.org/", 1, ["web", "general"], "free", "browser", "Long-running free training ground with basic and realistic missions."),
  lab("letsdefend", "LetsDefend", "https://letsdefend.io/", 1, ["blue"], "free tier", "browser", "SOC simulator with alerts to triage; free courses such as SOC Fundamentals."),
  lab("btlo", "Blue Team Labs Online", "https://blueteamlabs.online/", 2, ["blue", "forensics"], "free tier", "browser", "Investigations and challenges for defenders, with free and paid tiers."),
  lab("cyberdef", "CyberDefenders", "https://cyberdefenders.org/", 2, ["blue", "forensics", "network"], "free tier", "browser", "Blue-team challenges built on PCAPs, disk images and memory dumps."),
  lab("pcaps", "Wireshark sample captures", "https://wiki.wireshark.org/SampleCaptures", 1, ["network", "blue"], "free", "vm", "Real packet captures to open in Wireshark and explain."),
  lab("atomic", "Atomic Red Team", "https://github.com/redcanaryco/atomic-red-team", 3, ["blue"], "self-hosted", "vm", "Small, safe tests mapped to ATT&CK for checking detections in your own lab."),
  lab("cryptohack", "CryptoHack", "https://cryptohack.org/", 2, ["crypto"], "free", "browser", "Learn modern cryptography through puzzles, from XOR to elliptic curves."),
  lab("cryptopals", "Cryptopals", "https://cryptopals.com/", 3, ["crypto"], "free", "browser", "Classic exercise sets: implement real constructions and see why they fail."),
  lab("pwncollege", "pwn.college", "https://pwn.college/", 2, ["binary", "linux"], "free", "browser", "Arizona State University's free dojo, from Linux basics to memory safety."),
  lab("exploitedu", "Exploit Education", "https://exploit.education/", 3, ["binary"], "self-hosted", "vm", "Downloadable VMs that teach memory-safety bugs in an offline lab."),
  lab("microc", "Microcorruption", "https://microcorruption.com/", 3, ["binary"], "free", "browser", "Embedded-device reverse engineering puzzles in a browser debugger."),
  lab("rootme", "Root Me", "https://www.root-me.org/", 2, ["general", "web", "network", "crypto"], "free tier", "browser", "Hundreds of challenges across many categories."),
  lab("ctflearn", "CTFlearn", "https://ctflearn.com/", 1, ["general"], "free", "browser", "Bite-size CTF problems with a free account."),
  lab("killercoda", "Killercoda", "https://killercoda.com/", 2, ["cloud", "linux"], "free tier", "browser", "Disposable Linux and Kubernetes environments in the browser."),
  lab("kodekloud", "KodeKloud free labs", "https://kodekloud.com/free-labs/", 2, ["cloud", "linux"], "free tier", "browser", "Free hands-on labs for Linux, Docker and Kubernetes."),
  lab("cloudgoat", "CloudGoat", "https://github.com/RhinoSecurityLabs/cloudgoat", 3, ["cloud"], "self-hosted", "vm", "Vulnerable-by-design AWS scenarios deployed into your own account. Tear them down after; resources can cost money."),
  lab("gandalf", "Gandalf", "https://gandalf.lakera.ai/", 1, ["ai"], "free", "browser", "A legal prompt-injection game: each level adds a defence for you to understand."),
  lab("garak", "garak on your own model", "https://github.com/NVIDIA/garak", 3, ["ai"], "self-hosted", "vm", "Open source LLM vulnerability scanner. Point it only at models you run or are authorised to test."),
  lab("vulnhub", "VulnHub", "https://www.vulnhub.com/", 2, ["general", "network"], "self-hosted", "vm", "Downloadable vulnerable VMs to run on an isolated host-only network."),
  lab("msf2", "Metasploitable 2", "https://docs.rapid7.com/metasploit/metasploitable-2/", 2, ["network", "general"], "self-hosted", "vm", "Deliberately vulnerable Linux VM. Never expose it to the internet."),
];
