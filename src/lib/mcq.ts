import type { MCQ } from "./types";

export const mcqs: MCQ[] = [
  // Week 1
  {
    id: "w1-q1",
    week: 1,
    question: "Which is NOT one of the five essential characteristics of cloud computing?",
    choices: ["On-Demand Self-Service", "Resource Pooling", "Perpetual Licensing", "Measured Service"],
    answerIndex: 2,
    explanation:
      "The five NIST characteristics are On-Demand Self-Service, Broad Network Access, Resource Pooling, Rapid Elasticity, and Measured Service. 'Perpetual Licensing' is not one of them.",
  },
  {
    id: "w1-q2",
    week: 1,
    question: "In which service model does the provider manage the OS and runtime, but you manage the application and data?",
    choices: ["IaaS", "PaaS", "SaaS", "DaaS"],
    answerIndex: 1,
    explanation:
      "In PaaS the provider manages the platform (OS, runtime), and you only manage your application and data.",
  },
  {
    id: "w1-q3",
    week: 1,
    question: "A bank runs sensitive workloads on its own private cloud but bursts extra compute to a public cloud. This is:",
    choices: ["Public cloud", "Community cloud", "Hybrid cloud", "Private cloud"],
    answerIndex: 2,
    explanation:
      "Combining private and public clouds that work together is a hybrid cloud deployment model.",
  },
  {
    id: "w1-q4",
    week: 1,
    question: "Pay-as-you-go billing is enabled directly by which characteristic?",
    choices: ["Resource Pooling", "Measured Service", "Broad Network Access", "Rapid Elasticity"],
    answerIndex: 1,
    explanation:
      "Measured Service monitors and reports usage, which enables metered, pay-per-use billing.",
  },

  {
    id: "w1-q5",
    week: 1,
    question: "Which pillar is NOT part of IT transformation?",
    choices: ["People", "Process", "Technology", "Procurement"],
    answerIndex: 3,
    explanation: "IT transformation has three pillars: People (new roles/skills), Process (automation, self-service), and Technology (modern infrastructure, orchestration). Procurement is not one of them.",
  },
  {
    id: "w1-q6",
    week: 1,
    question: "In the cloud reference architecture, which layer receives consumer requests and provisions resources?",
    choices: ["Service Layer", "Control Layer", "Virtual Layer", "Physical Layer"],
    answerIndex: 1,
    explanation: "The control layer receives service-layer requests and provisions resources by interacting with virtual and physical layers.",
  },

  // Week 2
  {
    id: "w2-q1",
    week: 2,
    question: "Which virtualization type REQUIRES a modified guest operating system?",
    choices: ["Full virtualization", "Paravirtualization", "Hardware-assisted", "Process virtualization"],
    answerIndex: 1,
    explanation:
      "Paravirtualization modifies the guest OS so it makes hypercalls to cooperate with the hypervisor.",
  },
  {
    id: "w2-q2",
    week: 2,
    question: "A Type 1 hypervisor runs:",
    choices: ["On top of a host OS", "Directly on the hardware (bare-metal)", "Inside a VM", "As a browser plugin"],
    answerIndex: 1,
    explanation:
      "Type 1 (bare-metal) hypervisors run directly on hardware, giving higher performance than Type 2 (hosted).",
  },
  {
    id: "w2-q3",
    week: 2,
    question: "Representing an entire VM as a set of files is called:",
    choices: ["Isolation", "Encapsulation", "Portability", "Time slicing"],
    answerIndex: 1,
    explanation:
      "Encapsulation means the whole VM (config, disk, state) is stored as files, which enables easy backup and portability.",
  },
  {
    id: "w2-q4",
    week: 2,
    question: "Which component combines compute, storage, network, and the hypervisor into one software-defined system?",
    choices: ["Blade chassis", "HCI", "RAID controller", "HBA"],
    answerIndex: 1,
    explanation:
      "Hyper-Converged Infrastructure (HCI) integrates compute, storage, network, and virtualization into a single managed platform.",
  },

  {
    id: "w2-q5",
    week: 2,
    question: "Which subsystem virtualization presents virtual NICs and virtual disks to VMs?",
    choices: ["Processor virtualization", "Memory virtualization", "I/O virtualization", "Process virtualization"],
    answerIndex: 2,
    explanation: "I/O virtualization presents virtual I/O devices (NICs, disks) to virtual machines.",
  },

  // Week 3
  {
    id: "w3-q1",
    week: 3,
    question: "Which RAID level provides striping with NO fault tolerance?",
    choices: ["RAID 0", "RAID 1", "RAID 5", "RAID 6"],
    answerIndex: 0,
    explanation: "RAID 0 stripes data for speed but offers no redundancy — any disk failure loses data.",
  },
  {
    id: "w3-q6",
    week: 3,
    question: "RAID 3 uses a single dedicated parity disk and requires all data disks for every I/O request. This is:",
    choices: ["RAID 0", "RAID 3", "RAID 5", "RAID 1+0"],
    answerIndex: 1,
    explanation:
      "RAID 3 stripes with one dedicated parity disk; all disks participate in parallel I/O. RAID 5 distributes parity across all drives.",
  },
  {
    id: "w3-q2",
    week: 3,
    question: "Which write policy writes to cache first and to disk later (faster, but risky on power loss)?",
    choices: ["Write Through", "Write Back", "Write Around", "Write Once"],
    answerIndex: 1,
    explanation:
      "Write Back caches the write and flushes to disk later — faster, but data is at risk on power loss unless protected (e.g. cache vaulting).",
  },
  {
    id: "w3-q3",
    week: 3,
    question: "Block-level access over a dedicated network best describes:",
    choices: ["NAS", "SAN", "Object storage", "DAS only"],
    answerIndex: 1,
    explanation: "SAN provides block-level access over a dedicated high-speed network; NAS is file-level.",
  },
  {
    id: "w3-q4",
    week: 3,
    question: "Thin provisioning means storage is:",
    choices: ["Fully reserved upfront", "Allocated on demand as data is written", "Never expandable", "Mirrored automatically"],
    answerIndex: 1,
    explanation: "Thin provisioning allocates capacity on demand, improving utilization compared to thick (upfront) allocation.",
  },
  {
    id: "w3-q5",
    week: 3,
    question: "LUN masking is performed at the ____ to control which host sees which LUN.",
    choices: ["Switch (fabric)", "Storage array", "Host CPU", "DNS server"],
    answerIndex: 1,
    explanation:
      "LUN masking is an array-side access control. Zoning (the switch-side control) is the common distractor.",
  },

  {
    id: "w3-q5",
    week: 3,
    question: "How many I/O operations does a RAID 6 write typically require?",
    choices: ["2", "4", "6", "8"],
    answerIndex: 2,
    explanation: "RAID 6 write penalty = 6 I/O operations (3 reads + 3 writes) due to double parity.",
  },

  // Week 4
  {
    id: "w4-q1",
    week: 4,
    question: "Which FC port connects two switches (an Inter-Switch Link)?",
    choices: ["N_Port", "F_Port", "E_Port", "G_Port"],
    answerIndex: 2,
    explanation: "E_Port (Expansion port) connects two FC switches via an ISL.",
  },
  {
    id: "w4-q2",
    week: 4,
    question: "Which FC login step registers a node with the fabric and assigns an address?",
    choices: ["PLOGI", "PRLI", "FLOGI", "RSCN"],
    answerIndex: 2,
    explanation: "FLOGI (Fabric Login) is first; the node registers with the fabric and receives an FCID.",
  },
  {
    id: "w4-q3",
    week: 4,
    question: "Order of the FC data hierarchy from largest to smallest is:",
    choices: ["Frame → Sequence → Exchange", "Exchange → Sequence → Frame", "Sequence → Exchange → Frame", "Exchange → Frame → Sequence"],
    answerIndex: 1,
    explanation: "An Exchange contains Sequences, and a Sequence contains Frames (the smallest unit).",
  },
  {
    id: "w4-q4",
    week: 4,
    question: "BB_Credit in Fibre Channel is used for:",
    choices: ["Encryption", "Flow control (buffer-to-buffer)", "Zoning", "Compression"],
    answerIndex: 1,
    explanation: "BB_Credit is buffer-to-buffer flow control that prevents frame loss by tracking available receive buffers.",
  },
  {
    id: "w4-q5",
    week: 4,
    question: "Which zoning type is more flexible because a device keeps its zone even if moved to another port?",
    choices: ["Port zoning", "WWN zoning", "Hard zoning", "Mixed only"],
    answerIndex: 1,
    explanation: "WWN (soft) zoning is based on the device's WWN, so it remains valid regardless of which port it uses.",
  },
  {
    id: "w4-q6",
    week: 4,
    question: "The Fabric Login Server in an FC SAN is located at the predefined address:",
    choices: ["FFFFFC", "FFFFFE", "FFFFFD", "FFFFFA"],
    answerIndex: 1,
    explanation: "Fabric Login Server = FFFFFE (FLOGI). Name Server = FFFFFC; Fabric Controller = FFFFFD.",
  },

  {
    id: "w4-q5",
    week: 4,
    question: "What are the five parts of an FC frame?",
    choices: ["SOF, Header, Payload, CRC, EOF", "Header, Payload, CRC, ACK, EOF", "SOF, Payload, Parity, CRC, EOF", "SOF, Sequence, Payload, CRC, EOF"],
    answerIndex: 0,
    explanation: "An FC frame consists of SOF, Frame Header, Payload, CRC, and EOF.",
  },

  // Week 5
  {
    id: "w5-q1",
    week: 5,
    question: "In iSCSI, the host that sends storage requests is the:",
    choices: ["Target", "Initiator", "Director", "FCF"],
    answerIndex: 1,
    explanation: "The initiator is the client/host; the target is the storage device.",
  },
  {
    id: "w5-q2",
    week: 5,
    question: "Which iSCSI connection type offloads BOTH TCP and iSCSI processing to hardware?",
    choices: ["NIC + software initiator", "TOE NIC", "iSCSI HBA", "Standard NIC"],
    answerIndex: 2,
    explanation: "An iSCSI HBA offloads both TCP and iSCSI to hardware, minimizing CPU load (a TOE NIC offloads only TCP).",
  },
  {
    id: "w5-q3",
    week: 5,
    question: "Which provides automated iSCSI target discovery (DNS-like)?",
    choices: ["SendTargets", "iSNS", "FLOGI", "DCBX"],
    answerIndex: 1,
    explanation: "iSNS (Internet Storage Name Service) automates discovery; SendTargets is manual.",
  },
  {
    id: "w5-q4",
    week: 5,
    question: "FCIP is best described as:",
    choices: [
      "Host-to-storage block access over IP",
      "Tunneling FC frames over IP to link remote SANs",
      "A file-sharing protocol",
      "A RAID level",
    ],
    answerIndex: 1,
    explanation: "FCIP tunnels (encapsulates) FC frames in IP to connect two remote FC SANs — a SAN-extension technology.",
  },
  {
    id: "w5-q5",
    week: 5,
    question: "Which FCIP port merges fabrics via a virtual ISL through an FCIP tunnel?",
    choices: ["EX_Port", "VE_Port", "N_Port", "F_Port"],
    answerIndex: 1,
    explanation: "VE_Port merges fabrics through the FCIP tunnel. EX_Port connects without merging fabrics.",
  },

  {
    id: "w5-q5",
    week: 5,
    question: "At which OSI layer does iSCSI operate?",
    choices: ["Layer 2 (Data Link)", "Layer 4 (Transport)", "Layer 5 (Session)", "Layer 7 (Application)"],
    answerIndex: 2,
    explanation: "iSCSI is a session-layer protocol (Layer 5) handling login, authentication, discovery, and session management.",
  },
  {
    id: "w5-q6",
    week: 5,
    question: "An iSCSI address includes which combination?",
    choices: ["IP address + TCP port + IQN name", "WWN + FCID", "MAC address only", "VLAN ID + VSAN ID"],
    answerIndex: 0,
    explanation: "An iSCSI address = location (IP + TCP port) + unique IQN name.",
  },

  // Week 6
  {
    id: "w6-q1",
    week: 6,
    question: "A CNA combines the functions of:",
    choices: ["Two HBAs", "NIC and HBA", "Switch and router", "RAID and cache"],
    answerIndex: 1,
    explanation: "A Converged Network Adapter (CNA) merges NIC (LAN) and HBA (SAN) functions onto one card.",
  },
  {
    id: "w6-q2",
    week: 6,
    question: "Which DCB/CEE feature makes Ethernet lossless by pausing specific traffic classes?",
    choices: ["ETS", "PFC", "DCBX", "CN"],
    answerIndex: 1,
    explanation: "PFC (Priority Flow Control) pauses per traffic class to achieve lossless behavior required by FCoE.",
  },
  {
    id: "w6-q3",
    week: 6,
    question: "In FCoE, FPMA refers to a MAC address that is:",
    choices: ["Provided by the server", "Provided by the fabric (FC-MAP + FCID)", "Randomly generated", "Disabled"],
    answerIndex: 1,
    explanation: "FPMA = Fabric Provided MAC Address, built from FC-MAP + FCID. SPMA is server-provided.",
  },
  {
    id: "w6-q4",
    week: 6,
    question: "FCoE differs from FCIP/iSCSI because it runs:",
    choices: ["Over TCP/IP", "Directly on lossless Ethernet (no TCP/IP)", "Over USB", "Only on copper"],
    answerIndex: 1,
    explanation: "FCoE encapsulates FC directly in Ethernet frames on a lossless fabric — it does not use TCP/IP.",
  },

  {
    id: "w6-q5",
    week: 6,
    question: "In FPMA addressing, a MAC address consists of:",
    choices: ["24-bit FC-MAP + 24-bit FCID", "48-bit WWN", "IP address + port", "VLAN ID + VSAN ID"],
    answerIndex: 0,
    explanation: "FPMA MAC = 24-bit FC-MAP (fabric prefix) + 24-bit FC address (FCID).",
  },

  // Week 10
  {
    id: "w10-q1",
    week: 10,
    question: "TCP Incast throughput collapse is caused by:",
    choices: [
      "One sender to many receivers",
      "Many synchronized senders to one receiver overflowing buffers",
      "Encryption overhead",
      "Slow disks",
    ],
    answerIndex: 1,
    explanation: "TCP Incast is a many-to-one synchronized burst (e.g. scatter-gather) that overflows switch buffers, collapsing throughput.",
  },
  {
    id: "w10-q2",
    week: 10,
    question: "A Clos (spine-leaf) network is especially good for:",
    choices: ["North-South traffic", "East-West traffic", "Dial-up", "Single-path routing"],
    answerIndex: 1,
    explanation: "Clos/spine-leaf provides many equal-cost paths and high bisection bandwidth, ideal for East-West (server-to-server) traffic.",
  },
  {
    id: "w10-q3",
    week: 10,
    question: "Top-of-Rack (ToR) layout is characterized by:",
    choices: [
      "One switch per row, longer cables",
      "A switch in each rack, short in-rack cabling",
      "No switches at all",
      "Only fiber to the core",
    ],
    answerIndex: 1,
    explanation: "ToR places a switch in each rack → short cabling but more switches to manage (EoR centralizes at the row's end).",
  },
  {
    id: "w10-q4",
    week: 10,
    question: "Traffic entering or leaving the data center is called:",
    choices: ["East-West", "North-South", "Scatter-Gather", "Mice flow"],
    answerIndex: 1,
    explanation: "North-South traffic flows in/out of the data center; East-West is server-to-server inside it.",
  },

  {
    id: "w10-q5",
    week: 10,
    question: "A Fabric Extender primarily acts as:",
    choices: ["A remote line card for a parent switch", "A storage array controller", "An FCIP gateway", "A hypervisor module"],
    answerIndex: 0,
    explanation: "A Fabric Extender extends the parent aggregation switch into racks as remote line cards.",
  },
  {
    id: "w10-q6",
    week: 10,
    question: "Approximately what percentage of cloud data-center traffic is East-West?",
    choices: ["24%", "50%", "76%", "95%"],
    answerIndex: 2,
    explanation: "About 76% of cloud DC traffic is East-West (server-to-server within the data center).",
  },

  // Week 12
  {
    id: "w12-q1",
    week: 12,
    question: "A manager that controls compute, storage, and network from a single pane of glass is a:",
    choices: ["Element manager", "Unified manager", "Hypervisor", "HBA"],
    answerIndex: 1,
    explanation: "A unified manager provides centralized control across all resource types; an element manager handles a single type.",
  },
  {
    id: "w12-q2",
    week: 12,
    question: "Allocating resources using shares/weights (proportional under contention) is:",
    choices: ["Absolute allocation", "Relative allocation", "Static tiering", "Cache vaulting"],
    answerIndex: 1,
    explanation: "Relative allocation uses shares/weights; absolute allocation reserves a fixed amount.",
  },
  {
    id: "w12-q3",
    week: 12,
    question: "Hyperthreading makes one physical core appear as:",
    choices: ["Half a core", "Two logical CPUs", "A separate VM", "A storage tier"],
    answerIndex: 1,
    explanation: "Hyperthreading presents a single physical core as two logical CPUs to improve utilization.",
  },
  {
    id: "w12-q4",
    week: 12,
    question: "Using multiple physical paths between a host and its storage for redundancy is:",
    choices: ["NIC teaming", "Link aggregation", "Multipathing", "Traffic shaping"],
    answerIndex: 2,
    explanation: "Multipathing provides multiple paths to storage for redundancy and load balancing (NIC teaming/link aggregation are LAN-side).",
  },
  {
    id: "w12-q5",
    week: 12,
    question: "Automatically moving 'hot' data to SSDs and 'cold' data to HDDs is called:",
    choices: ["Thin provisioning", "Tiering", "Zoning", "Snapshotting"],
    answerIndex: 1,
    explanation: "Storage tiering relocates data across fast/slow tiers based on access frequency.",
  },
  {
    id: "w12-q6",
    week: 12,
    question: "The correct order of the control layer workflow is:",
    choices: ["Provisioning → Discovery → Grading → Allocation", "Discovery → Grading → Allocation → Provisioning", "Grading → Discovery → Provisioning → Allocation", "Allocation → Provisioning → Discovery → Grading"],
    answerIndex: 1,
    explanation: "Resources are discovered, graded into tiers, allocated (relative/absolute), then provisioned per the service catalog.",
  },

];

export function mcqsForWeek(weekNumber: number | "all"): MCQ[] {
  if (weekNumber === "all") return mcqs;
  return mcqs.filter((q) => q.week === weekNumber);
}
