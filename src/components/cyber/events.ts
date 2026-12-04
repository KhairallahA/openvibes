export type WinEvent = { id: string; log: string; name: string; why: string; look: string; tag: "logon" | "account" | "process" | "persistence" | "kerberos" | "tamper" };

const e = (id: string, log: string, name: string, why: string, look: string, tag: WinEvent["tag"]): WinEvent => ({ id, log, name, why, look, tag });

export const EVENTS: WinEvent[] = [
  e("4624", "Security", "An account successfully logged on", "Every successful logon, with a logon type: 2 interactive, 3 network, 10 Remote Desktop.", "Type 10 from unexpected IPs, logons at odd hours, one account logging on to many hosts.", "logon"),
  e("4625", "Security", "An account failed to log on", "Failed logons with a status code that says why.", "Bursts from one source (password guessing) or one password tried across many accounts (spraying).", "logon"),
  e("4634 / 4647", "Security", "An account was logged off", "Ends a session; pair with 4624 to measure how long it lasted.", "Very short network sessions repeated across many hosts.", "logon"),
  e("4648", "Security", "Logon with explicit credentials", "Someone ran something as another user (runas, scheduled tasks, mapped drives).", "Admin credentials typed on a workstation that should never see them.", "logon"),
  e("4672", "Security", "Special privileges assigned to new logon", "An admin-equivalent account logged on.", "Privileged logons on ordinary workstations.", "logon"),
  e("4740", "Security", "A user account was locked out", "Lockouts after too many failures.", "Many lockouts at once suggests password spraying.", "logon"),
  e("4688", "Security", "A new process has been created", "Process creation, including the command line if you enable that policy.", "Office apps spawning PowerShell or cmd; long encoded command lines.", "process"),
  e("4104", "PowerShell / Operational", "Script block logging", "Records the PowerShell code that actually ran, even if it was obfuscated at launch.", "Download-and-run patterns, encoded blobs, attempts to disable security tools.", "process"),
  e("Sysmon 1 / 3 / 11", "Sysmon", "Process create / network connection / file create", "Sysmon (free, from Sysinternals) adds hashes, parent processes and network detail.", "Odd parent-child chains and unexpected processes talking to the internet.", "process"),
  e("4697 / 7045", "Security / System", "A service was installed", "New services are a common way to survive reboots.", "Services with random names, or running from temp or user folders.", "persistence"),
  e("4698", "Security", "A scheduled task was created", "Another common persistence method.", "Tasks running scripts from user-writable paths.", "persistence"),
  e("4720", "Security", "A user account was created", "New accounts should always match a ticket.", "Accounts created outside the normal process or at night.", "account"),
  e("4728 / 4732 / 4756", "Security", "A member was added to a security group", "Group membership changes (global, local, universal).", "Anyone added to Domain Admins or a local Administrators group.", "account"),
  e("4768 / 4769", "Security", "Kerberos TGT / service ticket requested", "The core of AD authentication, logged on domain controllers.", "One account requesting tickets for many services, especially with weak RC4 encryption.", "kerberos"),
  e("4776", "Security", "NTLM credential validation", "Legacy authentication checked by a domain controller.", "NTLM where Kerberos is expected, or many failures from one host.", "kerberos"),
  e("1102", "Security", "The audit log was cleared", "Almost never legitimate.", "Any occurrence. Treat it as a high-priority alert.", "tamper"),
];
