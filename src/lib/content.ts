import type { Week } from "./types";

export const weeks: Week[] = [
  // ─────────────────────────────────────────────────────────────────────────
  // WEEK 1 — CLOUD BASICS
  // ─────────────────────────────────────────────────────────────────────────
  {
    number: 1,
    slug: "cloud-basics",
    title: "Cloud Basics",
    summary:
      "What the cloud really is, how it differs from traditional IT, and the models that define every cloud service.",
    difficulty: "Beginner",
    accent: "blue",
    topics: [
      {
        id: "cloud-definition",
        title: "Cloud Definition",
        concept: {
          arabic:
            "الحوسبة السحابية هي طريقة لاستخدام موارد الحاسوب (سيرفرات، تخزين، شبكات) عبر الإنترنت بدل شرائها وتركيبها عندك. تدفع فقط على ما تستخدمه، وتأخذ ما تحتاجه فوراً.",
          english:
            "Cloud computing is a model for enabling on-demand network access to a shared pool of configurable computing resources (servers, storage, networks, applications) that can be rapidly provisioned and released with minimal management effort.",
          analogy:
            "Like electricity from the grid: you don't build a power plant, you plug in and pay for what you consume.",
        },
        points: [
          "On-demand access over the network",
          "Shared pool of resources",
          "Rapidly provisioned and released",
          "Pay-as-you-go pricing",
        ],
        examFocus: {
          mcqHints: [
            "The NIST definition keywords: on-demand, shared pool, rapidly provisioned, minimal management.",
            "Cloud is a MODEL, not a single technology.",
          ],
          definitions: [
            "Cloud computing = on-demand network access to a shared pool of configurable resources.",
          ],
          mistakes: [
            "Thinking cloud only means 'storing files online' — it includes compute, network, and platforms too.",
          ],
        },
      },
      {
        id: "traditional-vs-cloud",
        title: "Traditional IT vs Cloud",
        concept: {
          arabic:
            "في النظام التقليدي تشتري الأجهزة وتديرها بنفسك وتدفع تكاليف ثابتة كبيرة. في السحابة تستأجر الموارد وتدفع حسب الاستخدام وتتوسع بسرعة.",
          english:
            "Traditional IT relies on owned, on-premise hardware with high upfront capital expenditure (CapEx) and fixed capacity. Cloud shifts to operational expenditure (OpEx) with elastic, metered resources.",
          analogy:
            "Owning a car (traditional) vs using a ride-share / rental (cloud): no maintenance, pay per trip, scale up by ordering more.",
        },
        comparisons: [
          {
            title: "Traditional IT vs Cloud",
            columns: ["Aspect", "Traditional IT", "Cloud"],
            rows: [
              ["Cost model", "CapEx (buy upfront)", "OpEx (pay-as-you-go)"],
              ["Scaling", "Slow, buy new hardware", "Elastic, on-demand"],
              ["Management", "You manage everything", "Provider manages infrastructure"],
              ["Time to deploy", "Weeks / months", "Minutes"],
              ["Capacity", "Fixed, over-provisioned", "Flexible, right-sized"],
            ],
          },
        ],
        examFocus: {
          mcqHints: [
            "CapEx = traditional, OpEx = cloud.",
            "Elasticity and speed of deployment are the key cloud advantages.",
          ],
          definitions: [
            "CapEx: upfront capital spending on assets you own.",
            "OpEx: ongoing operational spending for services you consume.",
          ],
          mistakes: ["Confusing CapEx with OpEx in cost-model questions."],
        },
      },
      {
        id: "essential-characteristics",
        title: "Essential Characteristics",
        points: [
          "On-Demand Self-Service",
          "Broad Network Access",
          "Resource Pooling",
          "Rapid Elasticity",
          "Measured Service",
        ],
        concept: {
          arabic:
            "حددت NIST خمس خصائص أساسية يجب توفرها لكي تُسمى الخدمة سحابية حقيقية.",
          english:
            "NIST defines five essential characteristics that every true cloud must exhibit.",
          analogy:
            "Like a hotel: self check-in (self-service), accessible from anywhere, shared rooms pool, scale rooms for groups, and a bill metered per night.",
        },
        terms: [
          {
            term: "On-Demand Self-Service",
            meaning:
              "A user can provision resources automatically without human interaction with the provider.",
            example: "Launching a virtual machine from a web portal in seconds.",
          },
          {
            term: "Broad Network Access",
            meaning:
              "Resources are available over the network and accessed through standard mechanisms across devices.",
            example: "Accessing the same service from a laptop, tablet, or phone.",
          },
          {
            term: "Resource Pooling",
            meaning:
              "Provider resources serve multiple consumers using a multi-tenant model, dynamically assigned.",
            example: "Many customers' VMs running on one shared physical host.",
          },
          {
            term: "Rapid Elasticity",
            meaning:
              "Capabilities can scale out and in quickly, appearing unlimited to the consumer.",
            example: "Auto-scaling web servers during a traffic spike, then scaling back.",
          },
          {
            term: "Measured Service",
            meaning:
              "Resource usage is monitored, controlled, and reported, enabling pay-per-use billing.",
            example: "Being charged per GB stored and per compute hour.",
          },
        ],
        examFocus: {
          mcqHints: [
            "There are exactly FIVE essential characteristics.",
            "'Measured Service' = metering/billing transparency.",
            "'Resource Pooling' implies multi-tenancy.",
            "Slides use 'Broadband network access' — same as Broad Network Access.",
          ],
          definitions: [
            "Rapid Elasticity: ability to scale resources up/down quickly to match demand.",
          ],
          mistakes: [
            "Mixing up Rapid Elasticity (scaling) with Resource Pooling (multi-tenant sharing).",
          ],
        },
      },
      {
        id: "cloud-benefits-uses",
        title: "Cloud Benefits & Typical Uses",
        points: [
          "Backup",
          "Software testing",
          "SaaS",
          "Seasonal peaks",
          "Business agility",
          "Reduce IT costs",
          "High availability",
          "Business continuity",
          "Flexible scaling",
          "Increased collaboration",
          "Simplified management",
          "Flexibility of access",
        ],
        concept: {
          arabic:
            "السحابة توفر مرونة للأعمال وتقليل تكلفة البنية التحتية. الاستخدامات الشائعة: النسخ الاحتياطي، اختبار البرمجيات، SaaS، والتعامل مع ذروة الطلب الموسمية.",
          english:
            "Cloud enables business agility, reduced IT infrastructure investment, improved resource utilization, and simplified management. Typical uses include backup, software testing, SaaS delivery, and handling seasonal traffic peaks.",
          analogy:
            "Like renting extra chairs only for a wedding weekend — you scale up when needed and pay only for that period.",
        },
        terms: [
          {
            term: "Business Agility",
            meaning: "Quick time to market and ability to adapt rapidly to demand.",
            example: "Launching a new app in hours instead of months.",
          },
          {
            term: "Flexible Scaling",
            meaning: "Scale resources up or down based on workload.",
            example: "Auto-scaling web servers during a sale event.",
          },
          {
            term: "High Availability",
            meaning: "Services remain accessible with minimal downtime.",
            example: "Multi-region cloud deployment with failover.",
          },
        ],
        examFocus: {
          mcqHints: [
            "Typical uses from slides: backup, software testing, SaaS, seasonal peaks.",
            "Key benefits: business agility, reduce IT costs, high availability, flexible scaling.",
          ],
          definitions: [
            "Cloud provides business agility → quick time to market and reduced infrastructure investment.",
          ],
          mistakes: ["Forgetting seasonal peaks as a classic cloud use case."],
        },
      },
      {
        id: "service-models",
        title: "Service Models (IaaS / PaaS / SaaS)",
        points: ["IaaS", "PaaS", "SaaS"],
        concept: {
          arabic:
            "نماذج الخدمة تحدد ماذا تدير أنت وماذا يدير المزود. كلما صعدت من IaaS إلى SaaS، تدير أقل والمزود يدير أكثر.",
          english:
            "Service models define the division of management responsibility between the provider and the consumer.",
          analogy:
            "Pizza-as-a-Service: IaaS = you get the kitchen, PaaS = kitchen + ingredients, SaaS = pizza delivered ready to eat.",
        },
        terms: [
          {
            term: "IaaS (Infrastructure as a Service)",
            meaning:
              "Provider offers virtualized compute, storage, and network. You manage OS, runtime, and apps.",
            example: "Amazon EC2, virtual machines you configure yourself.",
          },
          {
            term: "PaaS (Platform as a Service)",
            meaning:
              "Provider manages the platform/runtime; you deploy and manage only your application and data.",
            example: "Google App Engine, Heroku — push code, platform handles the rest.",
          },
          {
            term: "SaaS (Software as a Service)",
            meaning:
              "Provider delivers complete ready-to-use software over the network; you just use it.",
            example: "Gmail, Office 365, Salesforce.",
          },
        ],
        comparisons: [
          {
            title: "Who Manages What",
            columns: ["Layer", "IaaS", "PaaS", "SaaS"],
            rows: [
              ["Applications", "You", "You", "Provider"],
              ["Data", "You", "You", "Provider"],
              ["Runtime / OS", "You", "Provider", "Provider"],
              ["Virtualization", "Provider", "Provider", "Provider"],
              ["Hardware / Network", "Provider", "Provider", "Provider"],
            ],
          },
        ],
        examFocus: {
          mcqHints: [
            "IaaS = most control, SaaS = least control for the user.",
            "PaaS targets developers; SaaS targets end users.",
          ],
          definitions: [
            "IaaS delivers infrastructure; PaaS delivers a development platform; SaaS delivers finished software.",
          ],
          mistakes: [
            "Saying the user manages the OS in PaaS — the provider does.",
          ],
        },
      },
      {
        id: "deployment-models",
        title: "Deployment Models",
        points: ["Public", "Private", "Hybrid", "Community"],
        concept: {
          arabic:
            "نماذج النشر تحدد من يملك السحابة ومن يستخدمها: عامة للجميع، خاصة لجهة واحدة، هجينة تجمع الاثنين، ومجتمعية لمجموعة لها هدف مشترك.",
          english:
            "Deployment models describe how cloud infrastructure is owned, sized, and made available to consumers.",
          analogy:
            "Public = public bus, Private = private car, Hybrid = car + bus mix, Community = company shuttle shared by partner firms.",
        },
        terms: [
          {
            term: "Public Cloud",
            meaning: "Open to the general public, owned by a cloud provider.",
            example: "AWS, Microsoft Azure, Google Cloud.",
          },
          {
            term: "Private Cloud",
            meaning: "Dedicated to a single organization for security/control.",
            example: "A bank's internal cloud in its own data center.",
          },
          {
            term: "Hybrid Cloud",
            meaning:
              "Combination of public and private, bound together to allow data/app portability.",
            example: "Sensitive data on private, bursting compute to public.",
          },
          {
            term: "Community Cloud",
            meaning:
              "Shared by several organizations with common concerns (mission, security, compliance).",
            example: "Several hospitals sharing a compliant healthcare cloud.",
          },
        ],
        examFocus: {
          mcqHints: [
            "Hybrid = public + private working together.",
            "Community = shared concerns among multiple organizations.",
          ],
          definitions: [
            "Private cloud is dedicated to one organization; community is shared by a specific group.",
          ],
          mistakes: [
            "Confusing community cloud with public cloud — community is restricted to a group with shared goals.",
          ],
        },
      },
      {
        id: "digital-transformation",
        title: "Digital Transformation & SMACIT",
        points: ["SMACIT", "3rd Platform", "Business Challenges", "IT Challenges"],
        concept: {
          arabic:
            "التحول الرقمي يضع التكنولوجيا في قلب المنتجات والعمليات لتسريع الأعمال وتمييزها. SMACIT (Social, Mobile, Analytics, Cloud, IoT) هو محرك هذا التحول، والـ 3rd Platform ينمو أسرع بكثير من تقنيات الـ 2nd Platform.",
          english:
            "Digital transformation puts technology at the heart of products, services, and operations to accelerate business and differentiate competitively. SMACIT (Social, Mobile, Analytics, Cloud, IoT) drives this shift. Investment in 3rd Platform technologies grows far faster than 2nd Platform (client-server) — cloud is the key enabler.",
          analogy:
            "Like upgrading from a local shop to a global online platform — same business idea, but technology changes everything about reach and speed.",
        },
        terms: [
          { term: "SMACIT", meaning: "Social, Mobile, Analytics, Cloud, IoT — pillars of digital transformation.", example: "Uber, Alibaba, and cloud-native apps built on SMACIT." },
          { term: "3rd Platform", meaning: "Cloud, mobile, social, big data/analytics era of IT growth.", example: "95% of IT investment growth 2013–2020 was 3rd Platform." },
          { term: "2nd Platform", meaning: "Client-server era (PCs, LANs, relational databases).", example: "Traditional on-premise enterprise apps." },
        ],
        examFocus: {
          mcqHints: [
            "IT transformation drives cloud adoption.",
            "Business challenges: shrinking markets, rising competition, time to market, IoT implications.",
            "IT challenges: data growth, aging tech, poor scalability, shadow IT, financial pressure.",
          ],
          definitions: ["Digital transformation: using technology to accelerate business and improve customer experience."],
          mistakes: ["Treating cloud as only storage — it's the enabler of digital transformation."],
        },
      },
      {
        id: "it-transformation",
        title: "IT Transformation (People, Process, Technology)",
        points: ["New IT Roles", "Automation", "Self-Service", "Service Catalog", "Orchestration"],
        concept: {
          arabic:
            "تحول IT يشمل ثلاثة محاور: People (أدوار ومهارات جديدة)، Process (أتمتة، self-service، chargeback)، Technology (بنية حديثة، orchestration، service catalog وبوابة self-service).",
          english:
            "IT transformation spans three pillars: People (new roles, shifting skills), Process (automation, self-service, chargeback model), and Technology (modern infrastructure, orchestration, service catalog and self-service portal).",
          analogy: "Like renovating a restaurant: new staff skills, streamlined ordering process, and modern kitchen equipment.",
        },
        terms: [
          { term: "Self-Service Portal", meaning: "Users provision cloud resources without IT tickets.", example: "Developer launches a VM from a web portal." },
          { term: "Service Catalog", meaning: "Predefined offerings users can request (VM sizes, storage tiers).", example: "Gold VM with 4 GB RAM and 80 GB disk." },
          { term: "Orchestration", meaning: "Automated coordination of provisioning across compute, storage, network.", example: "Auto-deploying VM + network + storage in one workflow." },
          { term: "Chargeback", meaning: "Billing internal teams for the cloud resources they consume.", example: "Finance department pays per VM-hour used." },
        ],
        examFocus: {
          mcqHints: [
            "Cloud benefits from slides: agility, reduce investment, improve utilization, reduce management.",
            "Self-service and automation are process-level IT transformation goals.",
          ],
          definitions: ["Orchestration: automated provisioning and coordination of cloud resources."],
          mistakes: ["Forgetting 'People' as a pillar of IT transformation — it's not just technology."],
        },
      },
      {
        id: "reference-architecture",
        title: "Cloud Reference Architecture",
        points: ["Service Layer", "Control Layer", "Virtual Layer", "Physical Layer"],
        concept: {
          arabic:
            "بنية السحابة المرجعية طبقات: Service Layer (ما يراه المستخدم)، Control Layer (إدارة وتخصيص الموارد)، Virtual Layer (VMs، LUNs، VLANs)، Physical Layer (سيرفرات، تخزين، شبكات حقيقية).",
          english:
            "The cloud reference architecture stacks four layers: Service Layer (what consumers see), Control Layer (discovery, grading, allocation, provisioning), Virtual Layer (VMs, virtual volumes, virtual networks), and Physical Layer (real servers, storage, and network hardware).",
          analogy: "Like a hotel: guests see rooms (service), management assigns rooms (control), rooms are logical units (virtual), and the building is physical.",
        },
        comparisons: [
          {
            title: "Traditional Data Center vs On-Premise Private Cloud",
            columns: ["Aspect", "Traditional DC", "Private Cloud"],
            rows: [
              ["Provisioning", "Manual, slow", "Automated, self-service"],
              ["Resource pooling", "Siloed per app", "Pooled and shared"],
              ["Management", "Element-by-element", "Unified control layer"],
              ["Elasticity", "Fixed capacity", "Dynamic allocation"],
            ],
          },
        ],
        examFocus: {
          mcqHints: [
            "Control layer sits between service layer and virtual/physical layers.",
            "Private cloud adds pooling, automation, and self-service on owned infrastructure.",
          ],
          definitions: ["Reference architecture: layered model of service, control, virtual, and physical resources."],
          mistakes: ["Equating any on-premise data center with a private cloud — automation and pooling define private cloud."],
        },
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // WEEK 2 — COMPUTE
  // ─────────────────────────────────────────────────────────────────────────
  {
    number: 2,
    slug: "compute",
    title: "Physical Layer — Compute",
    summary:
      "Servers, hyper-converged infrastructure, and the virtualization technology that powers every cloud VM.",
    difficulty: "Intermediate",
    accent: "cyan",
    topics: [
      {
        id: "physical-infrastructure",
        title: "Physical Infrastructure & Servers",
        points: ["Rack Server", "Blade Server", "Blade Chassis"],
        concept: {
          arabic:
            "البنية الفيزيائية هي الأجهزة الحقيقية في مركز البيانات. السيرفرات تأتي بأشكال مختلفة: Rack مستقل، وBlade رفيع يوضع داخل هيكل (Chassis) مشترك.",
          english:
            "The physical layer consists of the real hardware in the data center. Servers come as rack-mounted units or as blades inserted into a shared chassis that provides power, cooling, and networking.",
          analogy:
            "Rack servers are like standalone books on a shelf; blades are like thin books sharing one common spine (the chassis).",
        },
        diagram: "server-hypervisor-vm",
        terms: [
          {
            term: "Rack Server",
            meaning:
              "A self-contained server with its own power and cooling, mounted in a standard 19-inch rack.",
            example: "A 2U server bolted into a data-center rack.",
          },
          {
            term: "Blade Server",
            meaning:
              "A stripped-down server module that relies on a shared chassis for power, cooling, and networking.",
            example: "Multiple blades sliding into one blade enclosure.",
          },
          {
            term: "Blade Chassis",
            meaning:
              "The enclosure housing multiple blades and providing shared power, cooling, and I/O.",
            example: "A 10U chassis holding 16 blade servers.",
          },
        ],
        comparisons: [
          {
            title: "Rack Server vs Blade Server",
            columns: ["Aspect", "Rack Server", "Blade Server"],
            rows: [
              ["Power & cooling", "Self-contained", "Shared via chassis"],
              ["Density", "Lower", "Higher"],
              ["Cabling", "More cables", "Reduced (shared backplane)"],
              ["Cost (small scale)", "Lower upfront", "Higher (needs chassis)"],
              ["Best for", "Small / mixed loads", "Dense, large deployments"],
            ],
          },
        ],
        examFocus: {
          mcqHints: [
            "Blades share power/cooling via the chassis → higher density, less cabling.",
            "Rack servers are independent units.",
          ],
          definitions: [
            "Blade chassis provides shared power, cooling, and networking to blades.",
          ],
          mistakes: [
            "Saying blade servers are fully independent — they depend on the chassis.",
          ],
        },
      },
      {
        id: "hci",
        title: "Hyper-Converged Infrastructure (HCI)",
        points: [
          "Compute",
          "Storage",
          "Network",
          "Hypervisor",
          "Server nodes",
          "Direct-attached storage",
          "Data protection (mirroring/replication/erasure coding)",
        ],
        concept: {
          arabic:
            "HCI يجمع الحوسبة والتخزين والشبكة والهايبرفايزر في نظام واحد مُدار بالبرمجيات. يتكون من عقد سيرفرات متعددة مع تخزين مباشر وطبقة برمجية ذكية تدير الموارد.",
          english:
            "Hyper-Converged Infrastructure is a software-centric system delivering compute, storage, and networking in a tightly integrated platform. It typically consists of multiple server nodes, direct-attached storage, a hypervisor on each node, an intelligent software layer for orchestration, and built-in data protections (mirroring, replication, erasure coding).",
          analogy:
            "An all-in-one printer (print + scan + fax) instead of three separate machines.",
        },
        terms: [
          {
            term: "HCI",
            meaning:
              "Software-defined platform combining compute, storage, network, and virtualization in one node/cluster.",
            example: "Nutanix or VMware vSAN clusters.",
          },
          {
            term: "Intelligent Software Layer",
            meaning: "Manages and orchestrates resources across all HCI nodes.",
            example: "Software that pools storage and compute across the cluster.",
          },
        ],
        examFocus: {
          mcqHints: [
            "HCI = compute + storage + network + hypervisor, software-defined, single managed system.",
          ],
          definitions: ["HCI converges all infrastructure components into one managed platform."],
          mistakes: ["Forgetting that the hypervisor is a core part of HCI."],
        },
      },
      {
        id: "virtualization",
        title: "Virtualization",
        points: [
          "Infrastructure Virtualization (System, Storage, Network)",
          "Process Virtualization",
        ],
        concept: {
          arabic:
            "الافتراضية تخلق نسخة وهمية من المورد فوق العتاد الحقيقي. نوعان: افتراضية البنية (سيرفر/تخزين/شبكة) وافتراضية العمليات (JVM، Docker، Zones).",
          english:
            "Virtualization abstracts physical resources into virtual ones. Infrastructure virtualization covers system, storage, and network. Process virtualization creates isolated execution environments for applications (e.g. JVM, .NET, Docker containers, Solaris Zones).",
          analogy:
            "One apartment building (physical server) divided into many separate apartments (VMs).",
        },
        terms: [
          {
            term: "Infrastructure Virtualization",
            meaning:
              "Virtualizing hardware resources (servers, storage, network) into pools.",
            example: "Splitting one physical server into several VMs.",
          },
          {
            term: "Process Virtualization",
            meaning:
              "Creating a virtual execution environment for a single application/process.",
            example: "Java VM, .NET runtime, Docker containers, Solaris Zones.",
          },
          {
            term: "System Virtualization",
            meaning:
              "Abstracts compute, storage, and network so multiple VMs run on one physical machine.",
            example: "VMware ESXi, Xen, Microsoft Hyper-V.",
          },
        ],
        examFocus: {
          mcqHints: [
            "Infrastructure virtualization → hardware; process virtualization → a single app environment.",
          ],
          definitions: ["Virtualization = abstracting physical resources into virtual ones."],
          mistakes: ["Confusing process virtualization (e.g. JVM) with full machine virtualization."],
        },
      },
      {
        id: "hypervisor",
        title: "Hypervisor / VMM",
        concept: {
          arabic:
            "الهايبرفايزر (VMM) هو طبقة برمجية تدير الأجهزة الافتراضية وتوزع موارد العتاد بينها. نوعان: Type 1 على العتاد مباشرة، وType 2 فوق نظام تشغيل.",
          english:
            "A hypervisor (Virtual Machine Monitor) is the software layer that creates and runs virtual machines, allocating physical resources to each. Type 1 (bare-metal) runs directly on hardware; Type 2 (hosted) runs on a host OS.",
          analogy:
            "A building manager who divides one building's resources (water, power) fairly among all tenants (VMs).",
        },
        diagram: "server-hypervisor-vm",
        terms: [
          {
            term: "Hypervisor (VMM)",
            meaning: "Software that creates, runs, and manages virtual machines.",
            example: "VMware ESXi, Microsoft Hyper-V, KVM.",
          },
          {
            term: "Type 1 (Bare-metal)",
            meaning: "Runs directly on hardware; high performance.",
            example: "VMware ESXi, Xen, Hyper-V installed on the server itself.",
          },
          {
            term: "Type 2 (Hosted)",
            meaning: "Runs on top of a host operating system.",
            example: "VirtualBox, VMware Workstation.",
          },
          {
            term: "Processor Virtualization",
            meaning: "VMM multiplexes VMs on CPUs using time slicing.",
            example: "Round-robin scheduler sharing CPU among VMs.",
          },
          {
            term: "Memory Virtualization",
            meaning: "VMM partitions and maps virtual memory to physical RAM.",
            example: "Each VM gets isolated memory mappings.",
          },
          {
            term: "I/O Virtualization",
            meaning: "Virtualizes I/O devices so VMs access storage and network.",
            example: "Virtual NICs and virtual disks presented to VMs.",
          },
        ],
        comparisons: [
          {
            title: "Type 1 vs Type 2 Hypervisor",
            columns: ["Aspect", "Type 1 (Bare-metal)", "Type 2 (Hosted)"],
            rows: [
              ["Runs on", "Hardware directly", "A host OS"],
              ["Performance", "Higher", "Lower (extra OS layer)"],
              ["Use case", "Data centers / production", "Desktops / testing"],
              ["Example", "ESXi, Hyper-V, KVM", "VirtualBox, VMware Workstation"],
            ],
          },
        ],
        examFocus: {
          mcqHints: [
            "Type 1 = bare-metal = better performance.",
            "VMM is another name for the hypervisor.",
          ],
          definitions: [
            "Hypervisor/VMM: software layer that manages VMs and allocates hardware resources.",
          ],
          mistakes: ["Mixing up Type 1 (on hardware) and Type 2 (on host OS)."],
        },
      },
      {
        id: "vm-advantages",
        title: "Virtual Machine Advantages",
        points: ["Isolation", "Encapsulation", "Portability"],
        concept: {
          arabic:
            "من أهم فوائد الأجهزة الافتراضية: العزل بين الأجهزة، وتغليف الجهاز كملفات، وسهولة نقله بين السيرفرات.",
          english:
            "VMs provide isolation (a failure in one VM doesn't affect others), encapsulation (the whole VM is a set of files), and portability (move VMs between hosts easily).",
          analogy:
            "Each VM is a sealed lunchbox: contents don't spill into others (isolation), packed as one box (encapsulation), and easy to carry anywhere (portability).",
        },
        terms: [
          {
            term: "Isolation",
            meaning: "Each VM is independent; a crash or attack in one does not affect others.",
            example: "A virus in one VM cannot reach neighboring VMs.",
          },
          {
            term: "Encapsulation",
            meaning: "The entire VM (state, disk, config) is stored as a set of files.",
            example: "Copying a VM is just copying its files.",
          },
          {
            term: "Portability",
            meaning: "VMs can be moved or migrated between physical hosts.",
            example: "Live-migrating a VM to another server with no downtime.",
          },
        ],
        examFocus: {
          mcqHints: [
            "Encapsulation = VM as files → enables easy backup and portability.",
            "Isolation improves security and stability.",
          ],
          definitions: ["Encapsulation: representing an entire VM as files."],
          mistakes: ["Confusing isolation with encapsulation."],
        },
      },
      {
        id: "virtualization-types",
        title: "Virtualization Types",
        points: ["Full Virtualization", "Paravirtualization", "Hardware Assisted"],
        concept: {
          arabic:
            "هناك ثلاثة أساليب لافتراضية المعالج: الكاملة (محاكاة دون تعديل النظام)، وشبه الافتراضية (تعديل النظام ليتعاون)، والمدعومة بالعتاد (المعالج نفسه يساعد).",
          english:
            "Three approaches to CPU virtualization: full virtualization (guest OS unmodified, uses binary translation), paravirtualization (guest OS modified to cooperate via hypercalls), and hardware-assisted (CPU extensions like Intel VT-x / AMD-V help).",
          analogy:
            "Full = translator does all the work; Para = both parties learn a shared language; Hardware-assisted = a built-in real-time translator chip.",
        },
        comparisons: [
          {
            title: "Full vs Paravirtualization vs Hardware-Assisted",
            columns: ["Aspect", "Full", "Paravirtualization", "Hardware-Assisted"],
            rows: [
              ["Guest OS modified?", "No", "Yes", "No"],
              ["Technique", "Binary translation", "Hypercalls", "CPU extensions (VT-x/AMD-V)"],
              ["Performance", "Moderate (overhead)", "High", "High"],
              ["Compatibility", "High (any OS)", "Lower (needs modified OS)", "High"],
            ],
          },
        ],
        examFocus: {
          mcqHints: [
            "Paravirtualization REQUIRES a modified guest OS (hypercalls).",
            "Hardware-assisted uses CPU extensions (Intel VT-x, AMD-V).",
            "Full virtualization uses binary translation, no OS modification.",
          ],
          definitions: [
            "Paravirtualization: guest OS is modified to make hypercalls to the hypervisor.",
          ],
          mistakes: [
            "Saying full virtualization modifies the guest OS — it does not.",
          ],
        },
      },
      {
        id: "cpu-memory-virtualization",
        title: "CPU & Memory Virtualization",
        points: ["Time Slicing", "Memory Virtualization", "Oversubscription"],
        concept: {
          arabic:
            "افتراضية المعالج تستخدم تقسيم الوقت (Time Slicing) مع جدولة Round Robin. يمكن Oversubscribe أي عدد VCPUs أكبر من المعالجات الفعلية.",
          english:
            "CPU virtualization uses time slicing — the VMM schedules VMs on physical CPUs (round-robin, work-conserving). When #VCPUs > #physical CPUs, the system oversubscribes CPU resources. Memory virtualization maps each VM's virtual address space to physical RAM with VMM-controlled isolation.",
          analogy:
            "Time slicing is like one cashier serving many customers in quick turns; oversubscription is booking more appointments than rooms, assuming not everyone shows at once.",
        },
        terms: [
          {
            term: "Time Slicing",
            meaning: "Dividing CPU time into small slices shared among VMs.",
            example: "Each VM gets a few milliseconds of CPU in turn.",
          },
          {
            term: "Oversubscription",
            meaning: "Allocating more virtual CPUs than physical cores.",
            example: "8 VMs each with 2 vCPUs on a 4-core host.",
          },
          {
            term: "Memory Virtualization",
            meaning:
              "Mapping each VM's virtual memory to physical memory through the hypervisor.",
            example: "Two VMs each 'see' 4GB while sharing 6GB of physical RAM.",
          },
        ],
        examFocus: {
          mcqHints: ["Time slicing = sharing CPU time across VMs in turns."],
          definitions: ["Time slicing divides CPU time among multiple VMs."],
          mistakes: ["Thinking each VM gets a dedicated physical core by default."],
        },
      },
      {
        id: "vm-files",
        title: "VM Files",
        points: ["Configuration File", "Virtual Disk", "Snapshot", "Log File"],
        concept: {
          arabic:
            "كل جهاز افتراضي يُخزن كمجموعة ملفات: ملف الإعدادات، القرص الافتراضي، اللقطات (Snapshots)، وملفات السجل.",
          english:
            "Each VM is stored as a set of files — this is encapsulation in practice.",
          analogy: "A VM folder is like a complete 'machine in a box' made of files.",
        },
        terms: [
          {
            term: "Configuration File",
            meaning: "Defines the VM's hardware settings (CPU, RAM, NICs).",
            example: ".vmx file in VMware.",
          },
          {
            term: "Virtual Disk",
            meaning: "Stores the VM's operating system and data.",
            example: ".vmdk / .vhdx file.",
          },
          {
            term: "Snapshot",
            meaning: "Captures the VM's state at a point in time for rollback.",
            example: "Snapshot before installing an update.",
          },
          {
            term: "Log File",
            meaning: "Records VM activity and events for troubleshooting.",
            example: "vmware.log.",
          },
        ],
        examFocus: {
          mcqHints: [
            "Snapshot = point-in-time state, NOT a full backup.",
            "Virtual disk holds OS + data; config file holds hardware settings.",
            "Encapsulation enables snapshots and clones.",
          ],
          definitions: ["Snapshot: a saved point-in-time state of a VM for rollback."],
          mistakes: ["Treating a snapshot as a permanent backup."],
        },
      },
      {
        id: "subsystem-virtualization",
        title: "Which Subsystems to Virtualize?",
        points: ["CPU → Processor Virtualization", "Memory → Memory Virtualization", "I/O → I/O Virtualization", "Storage → Storage Virtualization"],
        concept: {
          arabic:
            "كل مورد في السيرفر يمكن افتراضيته: المعالج (time slicing)، الذاكرة (mapping)، أجهزة I/O (NICs، أقراص)، والتخزين (logical view فوق الأقراص الفيزيائية).",
          english:
            "Each physical subsystem maps to a virtualization type: CPU → processor virtualization (time slicing), Memory → memory virtualization (address mapping), I/O devices → I/O virtualization (virtual NICs/disks), Storage → storage virtualization (abstract logical view of physical disks).",
          analogy: "Like dividing a house into rooms — each room (subsystem) gets its own virtual space with shared utilities.",
        },
        terms: [
          { term: "Processor Virtualization", meaning: "VMM multiplexes VMs on CPUs using scheduling.", example: "Round-robin time slicing across 4 VMs." },
          { term: "I/O Virtualization", meaning: "Presents virtual I/O devices to VMs.", example: "Virtual NIC and virtual disk to each VM." },
          { term: "Network Virtualization", meaning: "Abstracts network resources into virtual switches/VLANs.", example: "vSwitch connecting VMs on one host." },
          { term: "Storage Virtualization", meaning: "Provides logical view of physical storage.", example: "LVM pooling disks into one volume." },
        ],
        examFocus: {
          mcqHints: ["Hypervisor abstracts processor, memory, network, AND storage of the compute system."],
          definitions: ["I/O virtualization: virtualizing storage and network devices for VMs."],
          mistakes: ["Thinking only CPU and memory are virtualized — I/O and storage are too."],
        },
      },
      {
        id: "vm-operations",
        title: "VM Migration, Snapshots & Clones",
        points: ["Live Migration", "Suspend/Resume", "Snapshot", "Clone"],
        concept: {
          arabic:
            "بفضل Encapsulation و Portability، يمكن نقل VM بين hosts (live migration)، تجميدها (suspend)، أخذ snapshot للحالة، أو استنساخها (clone) كنسخة مستقلة.",
          english:
            "Thanks to encapsulation and portability, VMs support live migration (move a running VM between hosts), suspend/resume, snapshots (point-in-time state capture), and clones (full copy as a new VM). Migration is independent of physical hardware.",
          analogy: "Moving a packed suitcase (VM files) from one apartment to another without unpacking.",
        },
        terms: [
          { term: "Live Migration", meaning: "Move a running VM to another host with minimal downtime.", example: "vMotion moving a VM during maintenance." },
          { term: "Suspend", meaning: "Freeze VM state to disk; resume later on same or different host.", example: "Pausing a VM before host reboot." },
          { term: "Clone", meaning: "Full copy of a VM creating an independent duplicate.", example: "Clone a golden-image VM for new deployments." },
        ],
        comparisons: [
          {
            title: "Snapshot vs Clone vs Backup",
            columns: ["Type", "Purpose", "Independent?", "Note"],
            rows: [
              ["Snapshot", "Point-in-time rollback", "No (depends on parent)", "Not a full backup"],
              ["Clone", "Duplicate VM", "Yes", "Full independent copy"],
              ["Backup", "Disaster recovery", "Yes", "Stored off-system"],
            ],
          },
        ],
        examFocus: {
          mcqHints: [
            "Portability enables migration of live, running VMs.",
            "Snapshot captures state; clone creates a new independent VM.",
          ],
          definitions: ["Live migration: moving a running VM between physical hosts."],
          mistakes: ["Using snapshot as a substitute for backup or clone."],
        },
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // WEEK 3 — STORAGE
  // ─────────────────────────────────────────────────────────────────────────
  {
    number: 3,
    slug: "storage",
    title: "Physical Layer — Storage",
    summary:
      "From spinning platters to RAID, caching, storage access methods, and provisioning strategies.",
    difficulty: "Intermediate",
    accent: "purple",
    topics: [
      {
        id: "hdd",
        title: "HDD Internals",
        points: ["Platter", "Head", "Track", "Sector"],
        concept: {
          arabic:
            "القرص الصلب الميكانيكي يخزن البيانات على أقراص دوارة (Platters) يقرأها رأس (Head). كل قرص مقسم إلى مسارات (Tracks) وكل مسار إلى قطاعات (Sectors).",
          english:
            "A hard disk drive stores data magnetically on rotating platters. A read/write head accesses data organized into concentric tracks, each divided into sectors.",
          analogy:
            "Like a vinyl record: the platter spins, the needle (head) reads grooves (tracks) split into segments (sectors).",
        },
        terms: [
          { term: "Platter", meaning: "Rotating magnetic disk that stores data.", example: "A 7200 RPM platter." },
          { term: "Head", meaning: "Reads/writes data on the platter surface.", example: "One head per platter surface." },
          { term: "Track", meaning: "Concentric circle on a platter.", example: "Outer tracks hold more sectors." },
          { term: "Sector", meaning: "Smallest addressable storage unit on a track.", example: "Traditionally 512 bytes." },
        ],
        examFocus: {
          mcqHints: ["Order from large to small: Platter → Track → Sector.", "Sector is the smallest addressable unit."],
          definitions: ["Sector: smallest addressable storage unit on a disk."],
          mistakes: ["Confusing track (a circle) with sector (a segment of a track)."],
        },
      },
      {
        id: "ssd-vs-hdd",
        title: "SSD vs HDD",
        concept: {
          arabic:
            "SSD يستخدم ذاكرة فلاش بدون أجزاء متحركة فيكون أسرع وأكثر تحملاً، بينما HDD أرخص لكل جيجابايت لكنه أبطأ.",
          english:
            "SSDs use flash memory with no moving parts — faster, more durable, lower latency. HDDs use mechanical platters — cheaper per GB, higher capacity but slower.",
          analogy: "SSD is instant memory recall; HDD is fetching a book from a spinning shelf.",
        },
        comparisons: [
          {
            title: "SSD vs HDD",
            columns: ["Aspect", "SSD", "HDD"],
            rows: [
              ["Moving parts", "None", "Yes (platters/heads)"],
              ["Speed", "Very fast", "Slower"],
              ["Latency", "Low (microseconds)", "Higher (milliseconds)"],
              ["Cost per GB", "Higher", "Lower"],
              ["Durability", "More shock-resistant", "Sensitive to shock"],
            ],
          },
        ],
        examFocus: {
          mcqHints: ["SSD = no moving parts, lower latency.", "HDD = lower cost per GB."],
          definitions: ["SSD: solid-state drive using flash memory, no mechanical parts."],
          mistakes: ["Claiming SSDs are cheaper per GB than HDDs."],
        },
      },
      {
        id: "raid",
        title: "RAID Techniques & Levels",
        points: ["Striping", "Mirroring", "Parity", "RAID 0/1/3/5/6/1+0"],
        concept: {
          arabic:
            "RAID يدمج عدة أقراص لتحسين الأداء أو الحماية. التقنيات الأساسية: التقسيم (Striping) للأداء، النسخ (Mirroring) للحماية، والتماثل (Parity) لاسترجاع البيانات.",
          english:
            "RAID (Redundant Array of Independent Disks) combines multiple disks for performance and/or fault tolerance using striping, mirroring, and parity.",
          analogy:
            "Striping = splitting work among workers (fast); mirroring = a backup twin; parity = a clue card to rebuild lost data.",
        },
        diagram: "raid-levels",
        terms: [
          { term: "Striping", meaning: "Spreads data across disks for speed (no redundancy).", example: "RAID 0." },
          { term: "Mirroring", meaning: "Duplicates data on a second disk for redundancy.", example: "RAID 1." },
          { term: "Parity", meaning: "Stores calculated data to rebuild a failed disk.", example: "RAID 5/6." },
        ],
        comparisons: [
          {
            title: "RAID Levels",
            columns: ["Level", "Technique", "Min Disks", "Fault Tolerance", "Note"],
            rows: [
              ["RAID 0", "Striping", "2", "None", "Fastest, no protection"],
              ["RAID 1", "Mirroring", "2", "1 disk", "50% usable capacity"],
              ["RAID 3", "Striping + dedicated parity", "3+", "1 disk", "Single parity disk; parallel I/O"],
              ["RAID 5", "Striping + distributed parity", "3", "1 disk", "Single distributed parity"],
              ["RAID 6", "Striping + double parity", "4", "2 disks", "Double parity"],
              ["RAID 1+0", "Mirror + stripe", "4", "1 per mirror", "Speed + redundancy (RAID 10)"],
            ],
          },
        ],
        examFocus: {
          mcqHints: [
            "RAID 0 = no fault tolerance (striping only).",
            "RAID 3 = single dedicated parity disk; all disks involved in parallel I/O.",
            "RAID 5 tolerates 1 disk failure; RAID 6 tolerates 2.",
            "RAID 1+0 (RAID 10) = mirroring + striping combined.",
            "RAID 6 write penalty: 6 I/O ops (3 reads + 3 writes) vs RAID 5's 4.",
          ],
          definitions: ["Parity: redundant data used to reconstruct a failed disk."],
          mistakes: ["Saying RAID 0 provides redundancy — it does not."],
        },
      },
      {
        id: "cache",
        title: "Cache",
        points: [
          "Read Hit / Read Miss",
          "Write Through / Write Back",
          "LRU / MRU",
          "Cache Watermarking",
          "Cache Mirroring / Cache Vaulting",
        ],
        concept: {
          arabic:
            "الكاش ذاكرة سريعة تخزن البيانات المتكررة لتسريع الوصول. عند الطلب: إذا وُجد في الكاش = Read Hit، وإلا = Read Miss.",
          english:
            "Cache is fast memory holding frequently accessed data. Read hit = data found in cache; read miss = must fetch from disk. Write policies and replacement algorithms manage it.",
          analogy:
            "Cache is your desk's top drawer: things you use often stay close; a 'miss' means walking to the storage room.",
        },
        terms: [
          { term: "Read Hit", meaning: "Requested data is already in cache.", example: "Fast response, no disk access." },
          { term: "Read Miss", meaning: "Data not in cache; fetched from disk.", example: "Slower; then cached for next time." },
          { term: "Write Through", meaning: "Writes go to cache AND disk immediately.", example: "Safer, but slower writes." },
          { term: "Write Back", meaning: "Writes go to cache first, disk later.", example: "Faster, but risk on power loss." },
          { term: "LRU", meaning: "Least Recently Used — evicts the oldest-used data.", example: "Drops data not touched for longest time." },
          { term: "MRU", meaning: "Most Recently Used — evicts the newest-used data.", example: "Useful for streaming/sequential scans." },
          { term: "Idle Flushing", meaning: "Flushes cache to disk when the system is idle.", example: "Commits data during low activity." },
          { term: "High Watermark Flushing", meaning: "Flushes when cache utilization hits high watermark (HWM).", example: "Prevents cache from filling completely." },
          { term: "Forced Flushing", meaning: "Immediately flushes all cache data to storage.", example: "Used under critical cache pressure." },
          { term: "Cache Mirroring", meaning: "Duplicates cache to protect against controller failure.", example: "Two controllers hold the same write cache." },
          { term: "Cache Vaulting", meaning: "Flushes cache to persistent storage on power loss.", example: "Battery-backed cache dumped to disk." },
        ],
        examFocus: {
          mcqHints: [
            "Write Through = safer (writes to disk immediately); Write Back = faster (risk on power failure).",
            "LRU evicts least recently used; MRU evicts most recently used.",
            "Cache Vaulting protects write-back cache during power loss.",
            "Watermarking: Idle, High watermark (HWM), and Forced flushing manage cache utilization.",
          ],
          definitions: ["Write Back: data written to cache first and to disk later."],
          mistakes: ["Swapping Write Through and Write Back behavior."],
        },
      },
      {
        id: "storage-access",
        title: "Storage Access Methods",
        points: ["Block-Level (SAN)", "File-Level (NAS)", "Object Storage"],
        concept: {
          arabic:
            "هناك ثلاث طرق للوصول للتخزين: على مستوى الكتل (SAN)، على مستوى الملفات (NAS)، والتخزين الكائني (Object).",
          english:
            "Storage can be accessed at the block level (SAN — raw blocks over a network), file level (NAS — shared file system), or as objects (object storage with metadata and an API).",
          analogy:
            "Block = raw bricks you build with; File = an organized filing cabinet; Object = parcels with labels stored in a warehouse.",
        },
        comparisons: [
          {
            title: "SAN vs NAS vs Object",
            columns: ["Aspect", "SAN (Block)", "NAS (File)", "Object"],
            rows: [
              ["Access unit", "Blocks", "Files", "Objects + metadata"],
              ["Protocol", "FC, iSCSI", "NFS, SMB", "HTTP/REST API"],
              ["Performance", "Highest", "Moderate", "Scalable, not low-latency"],
              ["Best for", "Databases, VMs", "File sharing", "Backups, media, cloud"],
            ],
          },
        ],
        examFocus: {
          mcqHints: [
            "SAN = block-level; NAS = file-level; Object = API/metadata-based.",
            "Databases prefer block (SAN).",
            "Traditional NAS = scale-up; Scale-out NAS = cluster of nodes pooled.",
          ],
          definitions: ["Object storage: data stored as objects with metadata, accessed via API."],
          mistakes: ["Confusing SAN (block) with NAS (file)."],
        },
      },
      {
        id: "nas-deployment",
        title: "NAS Deployment Options",
        points: ["Traditional NAS (Scale-up)", "Scale-out NAS"],
        concept: {
          arabic:
            "NAS يمكن نشره بطريقتين: تقليدي (Scale-up) بتوسيع جهاز واحد، أو Scale-out بتجميع عدة عقد في Cluster يعمل كـ NAS واحد.",
          english:
            "NAS deployment options: Traditional (scale-up) NAS upgrades a single system's capacity/performance; Scale-out NAS pools multiple processing and storage nodes in a cluster that works as a single NAS device, scaling without disruption.",
          analogy: "Scale-up = making one filing cabinet taller; scale-out = adding more cabinets managed as one library.",
        },
        comparisons: [
          {
            title: "Traditional vs Scale-out NAS",
            columns: ["Aspect", "Traditional (Scale-up)", "Scale-out"],
            rows: [
              ["Scaling", "Upgrade single system", "Add nodes to cluster"],
              ["Architecture", "Single file server", "Cluster of nodes"],
              ["Disruption", "May require downtime", "Non-disruptive expansion"],
            ],
          },
        ],
        examFocus: {
          mcqHints: ["Scale-out NAS = multiple nodes pooled as one NAS device."],
          definitions: ["Scale-out NAS: cluster of nodes providing unified NAS capacity and performance."],
          mistakes: ["Confusing scale-up (single box) with scale-out (cluster)."],
        },
      },
      {
        id: "storage-virtualization",
        title: "Storage Virtualization",
        points: ["Host-Based", "Array-Based", "Network-Based"],
        concept: {
          arabic:
            "افتراضية التخزين تخفي تفاصيل الأقراص الفعلية وتقدمها كمورد موحد. يمكن أن تكون على المضيف، أو على المصفوفة، أو على الشبكة.",
          english:
            "Storage virtualization abstracts physical storage into logical pools. It can be implemented host-based, array-based, or network-based.",
          analogy: "Like merging many hard drives so the user sees one big drive.",
        },
        terms: [
          { term: "Host-Based", meaning: "Virtualization done at the server/host level.", example: "Logical Volume Manager (LVM)." },
          { term: "Array-Based", meaning: "Done within the storage array controller.", example: "Storage array presenting LUNs." },
          { term: "Network-Based", meaning: "Done in the SAN network (e.g. a switch/appliance).", example: "Virtualization appliance in the fabric." },
        ],
        examFocus: {
          mcqHints: ["Three locations: host, array, network."],
          definitions: ["Storage virtualization: abstracting physical storage into logical pools."],
          mistakes: ["Mixing up where each type is implemented."],
        },
      },
      {
        id: "lun",
        title: "LUN, LUN Masking & Storage Pools",
        points: ["LUN", "LUN Masking", "Storage Pool"],
        concept: {
          arabic:
            "LUN هو قرص منطقي يُقدَّم للمضيف من مخزن التخزين. LUN Masking يتحكم بأي مضيف يرى أي LUN. وStorage Pool هو تجميع للأقراص لإنشاء LUNs منها.",
          english:
            "A LUN (Logical Unit Number) is a logical disk presented to a host. LUN masking controls which hosts can see which LUNs (access control). A storage pool aggregates physical disks to carve out LUNs.",
          analogy: "Storage pool = a shared water tank; LUNs = labeled bottles filled from it; LUN masking = who's allowed to take which bottle.",
        },
        terms: [
          { term: "LUN", meaning: "A logical unit (virtual disk) presented to a host.", example: "A 500GB LUN for a database server." },
          { term: "LUN Masking", meaning: "Restricts which hosts can access specific LUNs.", example: "Only the DB server sees the DB LUN." },
          { term: "Storage Pool", meaning: "Aggregated physical disks used to create LUNs.", example: "A pool of 20 disks carved into many LUNs." },
        ],
        examFocus: {
          mcqHints: ["LUN masking = access control at the storage array (which host sees which LUN)."],
          definitions: ["LUN: a logical disk unit presented to a host."],
          mistakes: ["Confusing LUN masking (array-side access control) with zoning (switch-side)."],
        },
      },
      {
        id: "metalun-expansion",
        title: "MetaLUN & LUN Expansion",
        points: ["Concatenated MetaLUN", "Striped MetaLUN"],
        concept: {
          arabic:
            "MetaLUN يوسّع LUN بدمج عدة LUNs. Concatenated يضيف سعة فقط، بينما Striped يضيف سعة وأداء لكنه أبطأ لأنه يعيد توزيع البيانات.",
          english:
            "MetaLUN expands LUNs by combining two or more LUNs. Concatenated metaLUN provides additional capacity only (quick expansion, no restriping). Striped metaLUN provides capacity and performance but expansion is slow because data is restriped.",
          analogy: "Concatenated = taping two notebooks end-to-end; striped = rewriting pages across both for speed.",
        },
        comparisons: [
          {
            title: "Concatenated vs Striped MetaLUN",
            columns: ["Aspect", "Concatenated", "Striped"],
            rows: [
              ["Capacity", "Yes", "Yes"],
              ["Performance", "No gain", "Improved"],
              ["Expansion speed", "Fast (no restripe)", "Slow (restripe required)"],
            ],
          },
        ],
        examFocus: {
          mcqHints: ["Concatenated = capacity only; Striped = capacity + performance."],
          definitions: ["MetaLUN: method to expand LUNs requiring additional capacity or performance."],
          mistakes: ["Thinking concatenated metaLUN improves performance — it does not."],
        },
      },
      {
        id: "provisioning",
        title: "Traditional vs Thin/Thick Provisioning",
        concept: {
          arabic:
            "Traditional (Thick) provisioning يخصص كل المساحة مقدماً. Virtual (Thin) provisioning يخصص عند الحاجة فقط، مع إمكانية توسيع Thin LUNs وإعادة توازن الـ Storage Pool.",
          english:
            "Traditional provisioning (thick) allocates full capacity upfront from a RAID set. Virtual provisioning (thin) allocates on demand from a storage pool as data is written. Thin LUNs can be expanded and the pool rebalanced as drives are added.",
          analogy: "Thick = reserving a full water tank now; Thin = filling the tank only as you use water.",
        },
        comparisons: [
          {
            title: "Traditional vs Virtual (Thin) Provisioning",
            columns: ["Aspect", "Traditional (Thick)", "Virtual (Thin)"],
            rows: [
              ["Allocation", "Upfront from RAID set", "On demand from pool"],
              ["Utilization", "Lower (unused allocated)", "Higher (over-provisioning)"],
              ["Expansion", "Create new LUN", "Expand thin LUN + pool rebalance"],
              ["Risk", "Wasted space", "Over-commit / out of space"],
            ],
          },
          {
            title: "Thin vs Thick Provisioning",
            columns: ["Aspect", "Thin", "Thick"],
            rows: [
              ["Allocation", "On demand", "Upfront (full)"],
              ["Utilization", "Higher", "Lower"],
              ["Risk", "Over-commit / out of space", "Wasted space"],
              ["Performance", "Slight overhead", "Predictable"],
            ],
          },
        ],
        examFocus: {
          mcqHints: ["Thin = allocate on demand; Thick = allocate all upfront."],
          definitions: ["Thin provisioning: storage allocated as needed, not upfront."],
          mistakes: ["Saying thin provisioning reserves all space at creation."],
        },
      },
      {
        id: "storage-array-architecture",
        title: "Storage System Architecture",
        points: ["Front End", "Back End", "Cache", "Controllers"],
        concept: {
          arabic:
            "نظام التخزين له واجهة أمامية (Front End) تتصل بالسيرفرات عبر SAN/NAS، وواجهة خلفية (Back End) تدير الأقراص الفيزيائية، مع كاش وcontrollers في المنتصف.",
          english:
            "A storage system has a front end connecting to hosts (via SAN/NAS ports), a back end managing physical drives, and controllers with cache in between. The front end handles host I/O; the back end handles RAID, tiering, and drive management.",
          analogy: "Front end = store checkout counters; back end = warehouse shelves; cache = items kept at the counter for speed.",
        },
        terms: [
          { term: "Front End", meaning: "Host-facing ports and protocols (FC, iSCSI, NFS).", example: "FC ports connecting to server HBAs." },
          { term: "Back End", meaning: "Physical drive enclosure and RAID management.", example: "Disk trays managed by the array controller." },
          { term: "Storage Controller", meaning: "Brain of the array — handles I/O, cache, RAID.", example: "Dual controllers for high availability." },
        ],
        examFocus: {
          mcqHints: ["Front end = host connection; back end = physical disks."],
          definitions: ["Front end: the interface through which hosts access storage."],
          mistakes: ["Confusing front end (host side) with back end (disk side)."],
        },
      },
      {
        id: "raid-write-penalties",
        title: "RAID Write Penalties & Read Operations",
        points: ["RAID 1: 2 writes", "RAID 5: 4 I/O ops", "RAID 6: 6 I/O ops", "Read Hit/Miss with Cache"],
        concept: {
          arabic:
            "كل RAID level له 'غرامة كتابة': RAID 1 يكتب مرتين، RAID 5 يحتاج 4 عمليات I/O (2 reads + 2 writes)، RAID 6 يحتاج 6 (3 reads + 3 writes). الكاش يقلل قراءة الأقراص عند Read Hit.",
          english:
            "Each RAID level has a write penalty: RAID 1 requires two disk writes per write; RAID 5 requires 4 I/O operations (2 reads of old data/parity + 2 writes); RAID 6 requires 6 I/O operations (3 reads + 3 writes with double parity). Cache reduces disk reads on cache hits.",
          analogy: "Write penalty = extra bookkeeping — mirroring doubles work; parity triples or more.",
        },
        comparisons: [
          {
            title: "RAID Write Penalties",
            columns: ["RAID Level", "Writes per Host Write", "I/O Operations"],
            rows: [
              ["RAID 1", "2 disk writes", "2 writes"],
              ["RAID 5", "1 host write", "4 I/O (2 read + 2 write)"],
              ["RAID 6", "1 host write", "6 I/O (3 read + 3 write)"],
            ],
          },
        ],
        examFocus: {
          mcqHints: [
            "RAID 1: every write = 2 disk writes.",
            "RAID 5 write penalty = 4 I/O ops; RAID 6 = 6 I/O ops.",
            "Read Hit = data in cache (fast); Read Miss = fetch from disk.",
          ],
          definitions: ["Write penalty: extra I/O operations required due to redundancy mechanism."],
          mistakes: ["Thinking RAID 5 and RAID 6 have the same write penalty."],
        },
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // WEEK 4 — FC SAN
  // ─────────────────────────────────────────────────────────────────────────
  {
    number: 4,
    slug: "fc-san",
    title: "FC SAN",
    summary:
      "Fibre Channel Storage Area Networks: components, topologies, ports, layers, addressing, and zoning.",
    difficulty: "Advanced",
    accent: "blue",
    topics: [
      {
        id: "san-concept",
        title: "SAN Concept & Components",
        points: ["HBA", "Cables", "Hub", "Switch", "Director"],
        concept: {
          arabic:
            "شبكة التخزين SAN تربط السيرفرات بأجهزة التخزين عبر شبكة عالية السرعة (غالباً Fibre Channel) على مستوى الكتل. مكوناتها: HBA، كابلات، هَب، سويتش، ودايركتور.",
          english:
            "A Storage Area Network (SAN) is a network whose primary purpose is transferring data between computer systems and storage devices. SAN implementations include Fibre Channel (FC) SAN, IP SAN (iSCSI/FCIP), and FCoE SAN.",
          analogy: "A private high-speed highway built only for storage traffic.",
        },
        diagram: "san-architecture",
        terms: [
          { term: "FC SAN", meaning: "SAN using Fibre Channel protocol; up to 16 Gb/s, lossless, highly scalable.", example: "Enterprise block storage over FC fabric." },
          { term: "IP SAN", meaning: "SAN using IP protocols (iSCSI, FCIP).", example: "Block storage over Ethernet." },
          { term: "FCoE SAN", meaning: "FC frames encapsulated over lossless Ethernet.", example: "Converged LAN/SAN." },
          { term: "HBA", meaning: "Host Bus Adapter — connects a server to the FC SAN.", example: "An FC HBA card in a server." },
          { term: "Switch", meaning: "Connects multiple devices in a switched fabric.", example: "A 24-port FC switch." },
          { term: "Director", meaning: "A large, highly-available, modular FC switch for enterprises.", example: "A core director with hundreds of ports." },
          { term: "Hub", meaning: "Legacy shared-bandwidth device (FC-AL).", example: "Used in older arbitrated loops." },
        ],
        examFocus: {
          mcqHints: [
            "HBA connects the host to the SAN.",
            "Director = enterprise-class, high port count, highly available switch.",
          ],
          definitions: ["HBA: Host Bus Adapter connecting a server to the storage network."],
          mistakes: ["Confusing a hub (shared bandwidth) with a switch (dedicated paths)."],
        },
      },
      {
        id: "topologies",
        title: "FC Topologies",
        points: ["Point-to-Point", "FC-AL (Arbitrated Loop)", "Switched Fabric"],
        concept: {
          arabic:
            "ثلاث طبولوجيات: نقطة لنقطة (اتصال مباشر)، حلقة محكّمة FC-AL (مشاركة)، ونسيج مُبدّل Switched Fabric (الأكثر استخداماً وقابلية للتوسع).",
          english:
            "FC supports point-to-point (direct), FC-AL (arbitrated loop, shared bandwidth, limited devices), and switched fabric (scalable, dedicated bandwidth — the dominant modern topology).",
          analogy: "Point-to-point = a single private road; FC-AL = a shared ring road; Switched fabric = a city of interconnected highways.",
        },
        comparisons: [
          {
            title: "FC Topologies",
            columns: ["Topology", "Bandwidth", "Scalability", "Note"],
            rows: [
              ["Point-to-Point", "Dedicated", "2 devices only", "Direct link"],
              ["FC-AL", "Shared", "Up to 126 devices", "Loop, legacy"],
              ["Switched Fabric", "Dedicated", "Very high", "Modern standard"],
            ],
          },
        ],
        examFocus: {
          mcqHints: [
            "FC-AL = shared bandwidth, up to 126 nodes.",
            "Switched fabric = scalable, dedicated bandwidth, most common today.",
          ],
          definitions: ["Switched Fabric: FC topology using switches for dedicated, scalable connectivity."],
          mistakes: ["Thinking FC-AL gives dedicated bandwidth — it's shared."],
        },
      },
      {
        id: "ports",
        title: "FC Port Types",
        points: ["N_Port", "F_Port", "E_Port"],
        concept: {
          arabic:
            "أنواع المنافذ في FC تحدد دور كل منفذ: N_Port على العقدة، F_Port على السويتش يقابل العقدة، وE_Port يربط بين سويتشين.",
          english:
            "FC port types define roles: N_Port (node port on server/storage), F_Port (fabric port on switch connecting a node), E_Port (expansion port linking two switches — ISL).",
          analogy: "N_Port = your house door; F_Port = the street's connection point; E_Port = a bridge between two neighborhoods.",
        },
        terms: [
          { term: "N_Port", meaning: "Node port on a host or storage device.", example: "HBA port on a server." },
          { term: "F_Port", meaning: "Fabric port on a switch that connects to an N_Port.", example: "Switch port facing a server." },
          { term: "E_Port", meaning: "Expansion port connecting two switches (ISL).", example: "Inter-Switch Link between two FC switches." },
        ],
        examFocus: {
          mcqHints: [
            "N = Node, F = Fabric (switch-to-node), E = Expansion (switch-to-switch / ISL).",
          ],
          definitions: ["E_Port: connects two FC switches via an Inter-Switch Link (ISL)."],
          mistakes: ["Mixing N_Port (node) with F_Port (switch side)."],
        },
      },
      {
        id: "fc-layers",
        title: "FC Protocol Layers",
        points: ["FC-0", "FC-1", "FC-2", "FC-3", "FC-4"],
        concept: {
          arabic:
            "بروتوكول FC مكوّن من خمس طبقات من FC-0 (الفيزيائية) إلى FC-4 (الربط مع البروتوكولات العليا مثل SCSI).",
          english:
            "Fibre Channel has 5 layers: FC-0 (physical/media), FC-1 (encoding), FC-2 (framing/flow control), FC-3 (common services), FC-4 (protocol mapping, e.g. SCSI over FC).",
          analogy: "Like the OSI stack but specialized for storage networking.",
        },
        comparisons: [
          {
            title: "FC Layers",
            columns: ["Layer", "Role"],
            rows: [
              ["FC-4", "Protocol mapping (e.g. SCSI, IP over FC)"],
              ["FC-3", "Common services"],
              ["FC-2", "Framing, sequencing, flow control"],
              ["FC-1", "Encoding / decoding"],
              ["FC-0", "Physical layer (media, cables, speed)"],
            ],
          },
        ],
        examFocus: {
          mcqHints: [
            "FC-2 handles framing and flow control (BB_Credit).",
            "FC-4 maps upper-layer protocols like SCSI.",
            "FC-0 is the physical layer.",
          ],
          definitions: ["FC-2: framing, sequencing, and flow control layer."],
          mistakes: ["Reversing the order — FC-0 is physical, FC-4 is protocol mapping."],
        },
      },
      {
        id: "wwn",
        title: "World Wide Names (WWN)",
        points: ["WWNN", "WWPN"],
        concept: {
          arabic:
            "WWN عنوان فريد عالمي لأجهزة FC مثل عنوان MAC. WWNN يميّز العقدة كاملة، وWWPN يميّز كل منفذ.",
          english:
            "A World Wide Name is a globally unique 64-bit identifier (like a MAC address) for FC devices. WWNN identifies the whole node; WWPN identifies an individual port.",
          analogy: "WWNN = a person's national ID; WWPN = each of their phone numbers.",
        },
        terms: [
          { term: "WWNN", meaning: "World Wide Node Name — identifies the entire device/node (adapter).", example: "One WWNN per HBA card; dual-port HBA has one WWNN." },
          { term: "WWPN", meaning: "World Wide Port Name — identifies each port.", example: "Dual-port HBA has two WWPNs." },
          { term: "FC Address (FCID)", meaning: "Dynamic 24-bit address assigned during FLOGI: Domain ID + Area ID + Port ID.", example: "239 domains × 256 areas × 256 ports ≈ 15.6M ports." },
          { term: "Domain ID", meaning: "Unique number assigned to each switch in the fabric.", example: "Up to 239 domain IDs available." },
        ],
        examFocus: {
          mcqHints: [
            "WWNN = node/adaptor; WWPN = port. Dual-port HBA = 1 WWNN + 2 WWPNs.",
            "FC address assigned at fabric login; WWN is static (like MAC).",
            "Name Server maps WWNs to dynamic FC addresses.",
          ],
          definitions: ["WWPN: unique identifier for an individual FC port."],
          mistakes: ["Confusing WWNN (node-level) with WWPN (port-level)."],
        },
      },
      {
        id: "fc-data-structure",
        title: "FC Data Structure",
        points: ["Exchange", "Sequence", "Frame"],
        concept: {
          arabic:
            "تنظيم البيانات في FC هرمي: Exchange يحتوي عدة Sequences، وكل Sequence يحتوي عدة Frames.",
          english:
            "FC data is hierarchical: an Exchange contains one or more Sequences, and each Sequence contains one or more Frames (the smallest unit).",
          analogy: "Exchange = a whole conversation; Sequence = a paragraph; Frame = a single sentence.",
        },
        comparisons: [
          {
            title: "FC Data Hierarchy",
            columns: ["Unit", "Contains", "Note"],
            rows: [
              ["Exchange", "Multiple sequences", "Largest unit (a full operation)"],
              ["Sequence", "Multiple frames", "Set of related frames"],
              ["Frame", "Payload", "Smallest transmission unit"],
            ],
          },
        ],
        examFocus: {
          mcqHints: ["Largest → smallest: Exchange → Sequence → Frame."],
          definitions: ["Frame: the smallest unit of data transfer in Fibre Channel."],
          mistakes: ["Reversing the hierarchy order."],
        },
      },
      {
        id: "fc-login",
        title: "FC Login Process",
        points: ["FLOGI", "PLOGI", "PRLI"],
        concept: {
          arabic:
            "للانضمام إلى الـ Fabric يمر الجهاز بثلاث مراحل تسجيل دخول: FLOGI مع الـ Fabric، PLOGI مع الجهاز الآخر، وPRLI لتسجيل البروتوكول العلوي.",
          english:
            "FC login has three stages: FLOGI (Fabric Login — register with the fabric/switch, get an address), PLOGI (Port Login — establish a session with another N_Port), PRLI (Process Login — establish upper-layer protocol parameters, e.g. SCSI).",
          analogy: "FLOGI = entering the building & getting a badge; PLOGI = introducing yourself to a colleague; PRLI = agreeing on what work you'll do together.",
        },
        terms: [
          { term: "FLOGI", meaning: "Fabric Login — node registers with the fabric and gets an FCID.", example: "First step when a port comes online." },
          { term: "PLOGI", meaning: "Port Login — session between two N_Ports.", example: "Server logs in to a storage port." },
          { term: "PRLI", meaning: "Process Login — negotiates upper-layer (e.g. SCSI) parameters.", example: "Establishes SCSI service parameters." },
        ],
        examFocus: {
          mcqHints: ["Order: FLOGI → PLOGI → PRLI.", "FLOGI is with the fabric; PLOGI is port-to-port.", "FLOGI uses Fabric Login Server at address FFFFFE."],
          definitions: ["FLOGI: Fabric Login, where a node registers with the fabric and receives an FCID."],
          mistakes: ["Mixing FLOGI (fabric) with PLOGI (port-to-port)."],
        },
      },
      {
        id: "fabric-services",
        title: "Fabric Services",
        points: ["Fabric Login Server", "Name Server", "Fabric Controller", "Management Server"],
        concept: {
          arabic:
            "السويتش يوفر خدمات Fabric: Login Server للتسجيل، Name Server لتسجيل المنافذ، Fabric Controller لإرسال RSCN، وManagement Server للإدارة.",
          english:
            "FC switches provide fabric services: Fabric Login Server (FFFFFE) for FLOGI, Name Server (FFFFFC) for WWN-to-FCID mapping, Fabric Controller (FFFFFD) for RSCN distribution, and Management Server (FFFFFA) for SAN management.",
          analogy: "Like a building's reception (login), directory (name server), and announcement system (RSCN).",
        },
        terms: [
          { term: "Fabric Login Server", meaning: "Predefined address FFFFFE; handles FLOGI.", example: "Node sends FLOGI with WWNN/WWPN, gets FCID back." },
          { term: "Name Server", meaning: "Address FFFFFC; registers and maps WWNs to FC addresses.", example: "Query all logged-in ports after FLOGI." },
          { term: "Fabric Controller", meaning: "Address FFFFFD; sends RSCN on fabric changes.", example: "Notifies nodes when zoning or topology changes." },
          { term: "RSCN", meaning: "Registered State Change Notification — alerts nodes of fabric changes.", example: "Zoning limits which nodes receive RSCNs." },
        ],
        examFocus: {
          mcqHints: [
            "Fabric Login Server = FFFFFE; Name Server = FFFFFC; Fabric Controller = FFFFFD.",
            "Without zoning, RSCNs go to ALL nodes in the fabric.",
          ],
          definitions: ["RSCN: notification sent when fabric configuration changes."],
          mistakes: ["Confusing Name Server (FFFFFC) with Fabric Login Server (FFFFFE)."],
        },
      },
      {
        id: "fabric-topologies",
        title: "Fabric Topologies & Link Aggregation",
        points: ["Single-Switch", "Mesh (Full/Partial)", "Core-Edge", "ISL Link Aggregation"],
        concept: {
          arabic:
            "بعد Switched Fabric، التصاميم تشمل: سويتش واحد، Mesh (كامل/جزئي)، Core-Edge، وتجميع ISLs في Port-Channel لزيادة النطاق.",
          english:
            "Beyond basic FC-SW: single-switch fabric (no ISLs), full/partial mesh (switches interconnected), core-edge (storage on core tier), and ISL link aggregation combining multiple ISLs into one logical port-channel for higher throughput.",
          analogy: "Link aggregation = merging several highway lanes into one wider road.",
        },
        comparisons: [
          {
            title: "Fabric Design Patterns",
            columns: ["Topology", "Description", "Note"],
            rows: [
              ["Single-switch", "One switch, all nodes connected", "No ISLs needed"],
              ["Full mesh", "Every switch connected to every other", "Max 1 ISL hop"],
              ["Partial mesh", "Not all switches interconnected", "Some paths longer"],
              ["Core-edge", "Edge + core tiers; storage on core", "Scalable enterprise design"],
            ],
          },
        ],
        terms: [
          { term: "ISL Link Aggregation", meaning: "Combines multiple ISLs into one logical ISL (port-channel).", example: "3×8Gb ISLs → 24Gb port-channel." },
        ],
        examFocus: {
          mcqHints: ["Link aggregation = multiple ISLs → one logical ISL with combined bandwidth."],
          definitions: ["Core-edge: storage connected to core tier switches; compute to edge."],
          mistakes: ["Confusing mesh topology with arbitrated loop (FC-AL)."],
        },
      },
      {
        id: "flow-control-zoning",
        title: "Flow Control & Zoning",
        points: ["BB_Credit", "WWN Zoning", "Port Zoning", "Mixed Zoning"],
        concept: {
          arabic:
            "BB_Credit آلية التحكم بالتدفق في FC لمنع فقدان الإطارات. أما Zoning فيقسم الـ Fabric لمجموعات معزولة للأمان، ويكون حسب WWN أو حسب المنفذ أو مختلطاً.",
          english:
            "BB_Credit (Buffer-to-Buffer Credit) is FC's flow control to prevent frame loss by tracking available receive buffers. Zoning segments the fabric for security/isolation: WWN zoning (by device name), port zoning (by switch port), or mixed.",
          analogy: "BB_Credit = traffic lights preventing congestion; Zoning = VIP areas that only certain guests can enter.",
        },
        terms: [
          { term: "BB_Credit", meaning: "Buffer-to-buffer flow control counting available buffers.", example: "Sender stops when credits reach zero." },
          { term: "WWN Zoning", meaning: "Zones defined by device WWN (soft zoning).", example: "Flexible: device keeps zone if moved to another port." },
          { term: "Port Zoning", meaning: "Zones defined by switch port (hard zoning).", example: "More secure; tied to physical port." },
          { term: "Mixed Zoning", meaning: "Combines WWN and port-based zoning.", example: "WWN tied to a specific port of another node." },
          { term: "Zone Set", meaning: "Group of zones activated/deactivated as one entity; only one active at a time.", example: "Production zone set vs test zone set." },
        ],
        comparisons: [
          {
            title: "WWN Zoning vs Port Zoning",
            columns: ["Aspect", "WWN Zoning", "Port Zoning"],
            rows: [
              ["Based on", "Device WWN", "Switch port"],
              ["Flexibility", "High (move cables freely)", "Lower (tied to port)"],
              ["Security", "Lower (WWN spoofing)", "Higher"],
              ["Also called", "Soft zoning", "Hard zoning"],
            ],
          },
        ],
        examFocus: {
          mcqHints: [
            "BB_Credit = FC flow control (buffer-to-buffer).",
            "WWN zoning = flexible/soft; Port zoning = secure/hard.",
            "Zoning is on the SWITCH; LUN masking is on the ARRAY.",
          ],
          definitions: ["BB_Credit: buffer-to-buffer flow control mechanism in Fibre Channel."],
          mistakes: ["Confusing zoning (switch-side) with LUN masking (array-side)."],
        },
      },
      {
        id: "fc-frame-structure",
        title: "FC Frame Structure",
        points: ["SOF", "Frame Header", "Payload", "CRC", "EOF"],
        concept: {
          arabic:
            "أصغر وحدة نقل في FC هي الـ Frame. كل frame يتكون من 5 أجزاء: SOF (بداية)، Frame Header، Payload (البيانات)، CRC (للتحقق)، EOF (نهاية).",
          english:
            "The smallest FC transmission unit is a Frame. Each frame has five parts: SOF (Start of Frame), Frame Header, Payload (data), CRC (error checking), and EOF (End of Frame). Frames are grouped into Sequences, which form Exchanges.",
          analogy: "A frame is one envelope in a mail batch (sequence) that's part of a full shipment (exchange).",
        },
        terms: [
          { term: "SOF", meaning: "Start of Frame delimiter marking frame beginning.", example: "First bytes of every FC frame." },
          { term: "CRC", meaning: "Cyclic Redundancy Check for error detection.", example: "Validates frame integrity on receive." },
          { term: "EOF", meaning: "End of Frame delimiter marking frame end.", example: "Last bytes signaling frame completion." },
        ],
        examFocus: {
          mcqHints: ["Frame = 5 parts: SOF, header, payload, CRC, EOF.", "Frame is the SMALLEST FC data unit."],
          definitions: ["FC Frame: smallest unit of data transfer, containing SOF, header, payload, CRC, and EOF."],
          mistakes: ["Confusing frame (smallest) with exchange (largest)."],
        },
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // WEEK 5 — IP SAN
  // ─────────────────────────────────────────────────────────────────────────
  {
    number: 5,
    slug: "ip-san",
    title: "IP SAN",
    summary:
      "Running storage over IP networks with iSCSI and FCIP — initiators, targets, adapters, discovery, and tunneling.",
    difficulty: "Advanced",
    accent: "cyan",
    topics: [
      {
        id: "ip-san-overview",
        title: "IP SAN Overview & Benefits",
        points: ["Block over IP", "iSCSI", "FCIP", "Leverage Existing IP", "DR over WAN"],
        concept: {
          arabic:
            "IP SAN ينقل بيانات block-level عبر شبكات IP باستخدام iSCSI أو FCIP. مزاياه: استخدام البنية IP الموجودة (تكلفة أقل)، ربط SANs على مسافات بعيدة، حلول DR جاهزة، وخيارات أمان IP ناضجة.",
          english:
            "An IP SAN transports block-level data over IP networks using iSCSI or FCIP. Benefits: leverage existing IP infrastructure (lower cost than new FC), extend/connect SANs over long distances, mature DR solutions over WAN, and robust IP security options.",
          analogy: "Using existing roads (IP network) for storage trucks instead of building a separate highway (FC SAN).",
        },
        terms: [
          { term: "IP SAN", meaning: "SAN using IP protocols for block-level storage transport.", example: "iSCSI or FCIP over Ethernet." },
          { term: "Block-Level Transport", meaning: "Raw disk blocks sent over the network.", example: "Database writes as SCSI blocks over TCP." },
        ],
        examFocus: {
          mcqHints: [
            "IP SAN protocols: iSCSI (host-to-storage) and FCIP (SAN-to-SAN extension).",
            "Leveraging IP reduces cost vs deploying new FC infrastructure.",
          ],
          definitions: ["IP SAN: block-level SAN transport using IP-based protocols."],
          mistakes: ["Thinking IP SAN only means iSCSI — FCIP is also an IP SAN protocol."],
        },
      },
      {
        id: "iscsi",
        title: "iSCSI — Initiator & Target",
        points: ["Initiator", "Target"],
        concept: {
          arabic:
            "iSCSI ينقل أوامر SCSI فوق شبكات IP/Ethernet العادية. المُبادر (Initiator) هو العميل الذي يطلب، والهدف (Target) هو جهاز التخزين.",
          english:
            "iSCSI carries SCSI commands over standard IP/Ethernet networks. The initiator is the client (host) that sends requests; the target is the storage device that serves them.",
          analogy: "Initiator = customer placing an order; Target = warehouse fulfilling it — over the regular Ethernet 'roads'.",
        },
        diagram: "iscsi-stack",
        terms: [
          { term: "Initiator", meaning: "The host/client that initiates iSCSI requests.", example: "A server's iSCSI software initiator." },
          { term: "Target", meaning: "The storage device that responds to iSCSI requests.", example: "An iSCSI storage array exposing LUNs." },
        ],
        examFocus: {
          mcqHints: ["Initiator = host (sends); Target = storage (serves).", "iSCSI = SCSI over TCP/IP."],
          definitions: ["iSCSI: protocol that carries SCSI commands over IP networks."],
          mistakes: ["Swapping initiator (client) and target (storage)."],
        },
      },
      {
        id: "iscsi-adapters",
        title: "iSCSI Connection Types",
        points: ["NIC + Software", "TOE NIC", "iSCSI HBA"],
        concept: {
          arabic:
            "ثلاث طرق لتشغيل iSCSI: NIC عادي مع برنامج (المعالج يتحمل العبء)، TOE NIC (يخفف عبء TCP)، وiSCSI HBA (يتولى كل شيء عتادياً).",
          english:
            "Three iSCSI connection options trade CPU load for cost: standard NIC + software initiator (CPU does all processing), TOE NIC (TCP offload engine handles TCP), and iSCSI HBA (full hardware offload of iSCSI + TCP).",
          analogy: "Software NIC = you do all the cooking; TOE = a helper preps; HBA = a full chef handles everything.",
        },
        comparisons: [
          {
            title: "iSCSI Connection Types",
            columns: ["Type", "Processing", "CPU Load", "Cost"],
            rows: [
              ["NIC + Software", "CPU does TCP + iSCSI", "High", "Lowest"],
              ["TOE NIC", "Hardware does TCP", "Medium", "Medium"],
              ["iSCSI HBA", "Hardware does TCP + iSCSI", "Low", "Highest"],
            ],
          },
        ],
        examFocus: {
          mcqHints: [
            "iSCSI HBA = full hardware offload, lowest CPU load.",
            "TOE NIC offloads only the TCP part.",
          ],
          definitions: ["TOE: TCP Offload Engine that processes TCP in hardware."],
          mistakes: ["Thinking a software initiator offloads CPU — it uses the most CPU."],
        },
      },
      {
        id: "iscsi-modes",
        title: "Native vs Bridged iSCSI",
        points: ["Native iSCSI", "Bridged iSCSI"],
        concept: {
          arabic:
            "Native iSCSI: التخزين يدعم iSCSI مباشرة. Bridged iSCSI: يُستخدم جسر/بوابة لربط iSCSI بتخزين FC قديم.",
          english:
            "Native iSCSI connects an iSCSI initiator directly to an iSCSI-capable target. Bridged iSCSI uses a gateway/bridge to connect iSCSI hosts to existing FC storage.",
          analogy: "Native = same language end-to-end; Bridged = a translator between iSCSI and FC.",
        },
        comparisons: [
          {
            title: "Native vs Bridged iSCSI",
            columns: ["Aspect", "Native", "Bridged"],
            rows: [
              ["Target", "iSCSI-capable storage", "FC storage via gateway"],
              ["Bridge needed?", "No", "Yes"],
              ["Use case", "New iSCSI deployments", "Reusing FC investment"],
            ],
          },
        ],
        examFocus: {
          mcqHints: ["Bridged iSCSI needs a gateway to reach FC storage."],
          definitions: ["Bridged iSCSI: uses a bridge/gateway between iSCSI and FC."],
          mistakes: ["Thinking native iSCSI requires a bridge."],
        },
      },
      {
        id: "iscsi-discovery",
        title: "iSCSI Stack & Discovery",
        points: ["iSCSI Stack", "SendTargets", "iSNS"],
        concept: {
          arabic:
            "اكتشاف الأهداف في iSCSI يتم بطريقتين: SendTargets (يدوي بإعطاء عنوان الهدف) أو iSNS (خادم تسمية يكتشف الأهداف تلقائياً).",
          english:
            "iSCSI target discovery happens via SendTargets (initiator queries a known portal address) or iSNS (Internet Storage Name Service — automated discovery). iSNS discovery domains group devices like FC zones — initiators and targets must be in the same domain to communicate.",
          analogy: "SendTargets = dialing a known number; iSNS = a phone directory; discovery domains = VIP lists within the directory.",
        },
        terms: [
          { term: "SendTargets", meaning: "Manual discovery: initiator queries a known portal address.", example: "Admin enters target IP, gets target list." },
          { term: "iSNS", meaning: "Internet Storage Name Service — automated discovery/registration.", example: "Targets register; initiators look them up." },
          { term: "Discovery Domain", meaning: "iSNS grouping of initiators/targets (like FC zones).", example: "Devices must share a domain to communicate." },
          { term: "SCN", meaning: "State Change Notification from iSNS about network events.", example: "Alerts when devices join/leave a discovery domain." },
        ],
        examFocus: {
          mcqHints: [
            "iSNS = automatic discovery (DNS-like); SendTargets = manual.",
            "iSNS discovery domains function like FC zones.",
          ],
          definitions: ["iSNS: Internet Storage Name Service for automated iSCSI discovery."],
          mistakes: ["Confusing SendTargets (manual) with iSNS (automatic)."],
        },
      },
      {
        id: "fcip",
        title: "FCIP — Tunneling, EX_Port & VE_Port",
        points: ["FCIP", "Tunnel", "EX_Port", "VE_Port"],
        concept: {
          arabic:
            "FCIP يربط SANs بعيدة عبر IP. EX_Port يربط E_Port بدون دمج الـ Fabrics. VE_Port يدمج الـ Fabrics عبر نفق FCIP.",
          english:
            "FCIP tunnels FC frames over IP to connect remote SANs. Two modes: EX_Port on FCIP gateway connects to E_Port without merging fabrics (vendor-specific routing). VE_Port merges fabrics — behaves like E_Port but transports data through an FCIP tunnel as virtual ISLs.",
          analogy: "FCIP is a sealed pipeline carrying FC traffic through the IP 'ocean' between two islands (SANs).",
        },
        terms: [
          { term: "FCIP", meaning: "Tunnels FC traffic between SANs over IP (SAN extension).", example: "Linking two data-center SANs over WAN." },
          { term: "Tunnel", meaning: "Encapsulation of FC frames within IP/TCP packets.", example: "FC frames wrapped in IP for transport." },
          { term: "EX_Port", meaning: "FCIP gateway port connecting to E_Port without merging fabrics.", example: "Routes between fabrics without fabric merge." },
          { term: "VE_Port", meaning: "Virtual E_Port merging fabrics via FCIP tunnel (virtual ISL).", example: "Fabrics on both sides appear as one." },
        ],
        examFocus: {
          mcqHints: [
            "FCIP = tunnel FC over IP (SAN extension), NOT host-to-storage like iSCSI.",
            "EX_Port = no fabric merge; VE_Port = fabric merge via virtual ISL.",
          ],
          definitions: ["FCIP: encapsulates FC frames in IP to link distant SANs."],
          mistakes: ["Confusing FCIP (SAN-to-SAN extension) with iSCSI (host-to-storage)."],
        },
      },
      {
        id: "iscsi-stack-addressing",
        title: "iSCSI Protocol Stack & Addressing",
        points: ["Session Layer", "IQN", "IP + TCP Port", "Login & Auth"],
        concept: {
          arabic:
            "iSCSI يعمل فوق Ethernet/IP/TCP كبروتوكol طبقة Session (Layer 5). عنوان iSCSI = موقع (IP + port) + اسم فريد (IQN). مسؤول عن login، authentication، discovery، وإدارة الجلسة.",
          english:
            "iSCSI runs over Ethernet/IP/TCP as a session-layer protocol (Layer 5). An iSCSI address = location (IP address + TCP port number) + unique name (IQN). It handles login, authentication, target discovery, and session management. Stack: SCSI → iSCSI → TCP → IP → Ethernet.",
          analogy: "IQN is the person's name; IP+port is their street address — you need both to connect.",
        },
        diagram: "iscsi-stack",
        terms: [
          { term: "IQN", meaning: "iSCSI Qualified Name — unique identifier for initiator/target.", example: "iqn.2024-01.com.example:storage1." },
          { term: "Network Portal", meaning: "IP address + TCP port where iSCSI listens.", example: "192.168.1.10:3260." },
          { term: "Session Management", meaning: "iSCSI layer handles login, auth, and session lifecycle.", example: "Establishing a reliable session between initiator and target." },
        ],
        comparisons: [
          {
            title: "iSCSI Protocol Stack",
            columns: ["Layer", "Protocol", "Function"],
            rows: [
              ["Application", "SCSI", "Storage commands and data"],
              ["Session (L5)", "iSCSI", "Login, auth, discovery, session"],
              ["Transport (L4)", "TCP", "Reliable delivery"],
              ["Network (L3)", "IP", "Routing"],
              ["Data Link (L2)", "Ethernet", "Frames on the wire"],
            ],
          },
        ],
        examFocus: {
          mcqHints: [
            "iSCSI is a SESSION-layer protocol (Layer 5).",
            "iSCSI address = IP + TCP port + IQN name.",
            "Stack order: SCSI → iSCSI → TCP → IP → Ethernet.",
          ],
          definitions: ["IQN: unique iSCSI name identifying an initiator or target."],
          mistakes: ["Placing iSCSI at the transport layer — it's session layer."],
        },
      },
      {
        id: "dual-protocol-storage",
        title: "Dual-Protocol Storage (FC + iSCSI)",
        points: ["Same Array", "FC Port + iSCSI Port", "No Bridge Needed"],
        concept: {
          arabic:
            "بعض أنظمة التخزين توفر منافذ FC و iSCSI معاً، فيمكن لسيرفر FC وآخر iSCSI الوصول لنفس الـ LUNs بدون gateway.",
          english:
            "Some storage systems provide both FC and iSCSI ports, enabling FC-connected and iSCSI-connected servers to access the same LUNs in the same environment — no bridge device needed.",
          analogy: "One warehouse with two entrances (FC door and iSCSI door) to the same inventory.",
        },
        examFocus: {
          mcqHints: [
            "Dual-protocol = FC + iSCSI on same array, no bridge.",
            "Bridged iSCSI is only needed when storage is FC-only behind a gateway.",
          ],
          definitions: ["Dual-protocol storage: array with both FC and iSCSI front-end ports."],
          mistakes: ["Assuming iSCSI always needs a bridge — native or dual-protocol arrays do not."],
        },
      },
      {
        id: "fcip-encapsulation",
        title: "FCIP Encapsulation Stack",
        points: ["FC Frame", "FCIP Header", "TCP/IP", "FCP"],
        concept: {
          arabic:
            "FCIP يغلّف FC frames داخل IP packets: FC frame → FCIP header → TCP → IP → physical media. FCP (SCSI over FC) يحمل أوامر SCSI داخل الـ FC frame.",
          english:
            "FCIP encapsulates FC frames into IP packets: FC frame (with FCP/SCSI data) → FCIP header → TCP header → IP header → physical media. FCP (Fibre Channel Protocol) carries SCSI commands, data, and status inside the FC frame.",
          analogy: "FC frame is the letter; FCIP/TCP/IP are nested envelopes for long-distance delivery.",
        },
        terms: [
          { term: "FCP", meaning: "Fibre Channel Protocol — SCSI mapped over FC (FC-4).", example: "SCSI read/write commands in FC frames." },
          { term: "FCIP Header", meaning: "Header added when encapsulating FC into IP.", example: "Wraps FC frame for TCP transport." },
        ],
        examFocus: {
          mcqHints: ["FCIP encapsulation: FC frame → FCIP → TCP → IP.", "FCP = SCSI over FC at FC-4 layer."],
          definitions: ["FCIP encapsulation: wrapping FC frames in IP/TCP for SAN extension."],
          mistakes: ["Confusing FCP (SCSI over FC) with FCIP (FC tunneling over IP)."],
        },
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // WEEK 6 — FCoE
  // ─────────────────────────────────────────────────────────────────────────
  {
    number: 6,
    slug: "fcoe",
    title: "FCoE",
    summary:
      "Fibre Channel over Ethernet: converging SAN and LAN onto one lossless Ethernet fabric.",
    difficulty: "Advanced",
    accent: "purple",
    topics: [
      {
        id: "fcoe-concept",
        title: "FCoE Concept & Encapsulation",
        points: ["Encapsulation", "CNA", "Software FCoE Adapter", "FCoE Switch", "FCF"],
        concept: {
          arabic:
            "FCoE يغلّف إطارات FC داخل Ethernet على شبكة CEE بلا فقدان. يستخدم CNA (أو Software FCoE Adapter) على السيرفر، وFCoE Switch مع FCF.",
          english:
            "FCoE encapsulates FC frames into Ethernet on a lossless CEE network. Host options: CNA (hardware NIC+HBA) or software FCoE adapter (OS-resident). FCoE switch provides Ethernet bridge + FCF for FC forwarding, zoning, and fabric services.",
          analogy: "Putting FC 'cargo' into Ethernet 'trucks' so storage and data share one road.",
        },
        diagram: "fcoe-stack",
        terms: [
          { term: "Encapsulation", meaning: "Wrapping FC frames inside Ethernet frames.", example: "FC frame placed in an FCoE Ethernet frame." },
          { term: "CNA", meaning: "Converged Network Adapter — hardware NIC + HBA in one card.", example: "10GE + FC + FCoE ASICs on one adapter." },
          { term: "Software FCoE Adapter", meaning: "OS/hypervisor software performing FCoE processing on a standard NIC.", example: "Software initiator for FCoE on supported NICs." },
          { term: "FCoE Switch", meaning: "Switch with Ethernet bridge + FCF for FCoE traffic.", example: "Top-of-rack converged switch." },
          { term: "FCF", meaning: "FCoE Forwarder — FC switching, login, zoning, encapsulation/decapsulation.", example: "Routes FC frames within the converged fabric." },
        ],
        examFocus: {
          mcqHints: [
            "CNA = NIC + HBA combined (converges LAN + SAN on one adapter).",
            "FCF = FCoE Forwarder does the FC switching role.",
            "FCoE needs LOSSLESS Ethernet (no TCP/IP, unlike iSCSI/FCIP).",
          ],
          definitions: ["CNA: Converged Network Adapter combining NIC and HBA functions."],
          mistakes: ["Thinking FCoE runs over TCP/IP — it runs directly on lossless Ethernet."],
        },
      },
      {
        id: "fcoe-ports",
        title: "FCoE Virtual Ports",
        points: ["VN_Port", "VF_Port", "VE_Port"],
        concept: {
          arabic:
            "في FCoE تُحاكى منافذ FC افتراضياً فوق Ethernet: VN_Port (عقدة)، VF_Port (Fabric)، VE_Port (بين سويتشين).",
          english:
            "FCoE virtualizes FC ports over Ethernet: VN_Port (virtual node port on CNA), VF_Port (virtual fabric port on FCF), VE_Port (virtual expansion port between FCFs).",
          analogy: "The same N/F/E port roles from FC, now running virtually on Ethernet.",
        },
        comparisons: [
          {
            title: "FCoE Virtual Ports vs FC Equivalents",
            columns: ["FCoE Port", "FC Equivalent", "Role"],
            rows: [
              ["VN_Port", "N_Port", "Node port (on CNA)"],
              ["VF_Port", "F_Port", "Fabric port (on FCF)"],
              ["VE_Port", "E_Port", "Switch-to-switch (FCF-to-FCF)"],
            ],
          },
        ],
        examFocus: {
          mcqHints: ["V = virtual: VN→N, VF→F, VE→E port roles over Ethernet."],
          definitions: ["VN_Port: virtual node port on a CNA in FCoE."],
          mistakes: ["Forgetting the 'V' indicates the virtualized FCoE version of FC ports."],
        },
      },
      {
        id: "vlan-vsan",
        title: "VLAN vs VSAN",
        concept: {
          arabic:
            "VLAN يقسم شبكة Ethernet منطقياً، وVSAN يقسم شبكة FC SAN منطقياً. كلاهما عزل منطقي لكن في عالمين مختلفين.",
          english:
            "A VLAN logically segments an Ethernet/LAN; a VSAN logically segments an FC SAN. Both provide logical isolation but in different networks.",
          analogy: "VLAN partitions the data 'building'; VSAN partitions the storage 'building'.",
        },
        comparisons: [
          {
            title: "VLAN vs VSAN",
            columns: ["Aspect", "VLAN", "VSAN"],
            rows: [
              ["Network", "Ethernet / LAN", "Fibre Channel / SAN"],
              ["Purpose", "Segment broadcast domains", "Segment fabric / isolate SAN traffic"],
              ["Isolation", "Layer 2 LAN", "FC fabric services"],
            ],
          },
        ],
        examFocus: {
          mcqHints: ["VLAN → Ethernet; VSAN → FC SAN. FCoE switch maps VSAN to dedicated VLAN."],
          definitions: ["VSAN: virtual SAN logically partitioning a Fibre Channel fabric."],
          mistakes: ["Mixing VLAN (LAN) and VSAN (SAN) domains.", "Using VSAN VLANs for regular LAN traffic."],
        },
      },
      {
        id: "fcoe-connectivity",
        title: "FCoE SAN Connectivity",
        points: ["FCoE with Existing FC SAN", "End-to-End FCoE"],
        concept: {
          arabic:
            "FCoE إما يتصل بـ FC SAN موجود (CNA → FCoE Switch → FC Storage) أو End-to-End حيث التخزين والسيرفرات كلاهما FCoE.",
          english:
            "FCoE connectivity modes: (1) FCoE with existing FC SAN — FCoE switches bridge CEE network to FC SAN storage; (2) End-to-end FCoE — both compute and storage are FCoE-native, suitable for new deployments.",
          analogy: "Existing FC SAN = adding a translation layer; end-to-end = everyone speaks the same converged language.",
        },
        comparisons: [
          {
            title: "FCoE Connectivity Modes",
            columns: ["Mode", "Compute", "Storage", "Use Case"],
            rows: [
              ["With existing FC SAN", "CNA (FCoE)", "FC ports", "Leverage existing FC investment"],
              ["End-to-end FCoE", "CNA (FCoE)", "FCoE ports", "New greenfield deployment"],
            ],
          },
        ],
        examFocus: {
          mcqHints: ["End-to-end FCoE = both compute and storage are FCoE-native."],
          definitions: ["FCoE with existing FC SAN: FCoE switches interconnect CEE to FC storage."],
          mistakes: ["Thinking FCoE always replaces FC storage — it can bridge to existing FC SAN."],
        },
      },
      {
        id: "cee",
        title: "CEE / DCB Enhancements",
        points: ["PFC", "ETS", "CN", "DCBX"],
        concept: {
          arabic:
            "لجعل Ethernet بلا فقدان (Lossless) لـ FCoE، أُضيفت تحسينات CEE: PFC للتحكم بالتوقف لكل أولوية، ETS لتوزيع النطاق، CN للتحكم بالازدحام، وDCBX لتبادل الإعدادات.",
          english:
            "Converged Enhanced Ethernet (CEE/DCB) makes Ethernet lossless for FCoE: PFC (Priority Flow Control — pause per traffic class), ETS (Enhanced Transmission Selection — bandwidth allocation), CN (Congestion Notification), DCBX (DCB Exchange protocol — negotiates DCB settings).",
          analogy: "Traffic management for a shared road: PFC = lane-specific stop signs, ETS = lane width allocation, CN = congestion alerts, DCBX = agreeing on the rules.",
        },
        terms: [
          { term: "PFC", meaning: "Priority Flow Control — pauses specific traffic classes to prevent drops.", example: "Pauses storage traffic class without stopping LAN." },
          { term: "ETS", meaning: "Enhanced Transmission Selection — allocates bandwidth per class.", example: "Guarantees 40% bandwidth to FCoE." },
          { term: "CN", meaning: "Congestion Notification — signals congestion back to the source.", example: "Source slows down on congestion." },
          { term: "DCBX", meaning: "DCB Exchange — negotiates/exchanges DCB capabilities.", example: "Switch and CNA agree on PFC/ETS config." },
        ],
        examFocus: {
          mcqHints: [
            "PFC = lossless via per-priority pause (key for FCoE).",
            "ETS = bandwidth allocation per traffic class.",
            "DCBX = negotiates DCB parameters between devices.",
          ],
          definitions: ["PFC: Priority Flow Control providing lossless behavior per traffic class."],
          mistakes: ["Confusing PFC (pause/lossless) with ETS (bandwidth allocation)."],
        },
      },
      {
        id: "fip-addressing",
        title: "FIP, FCoE Process & Addressing",
        points: ["FIP Discovery", "FIP Login", "FCoE Process", "SPMA", "FPMA"],
        concept: {
          arabic:
            "FCoE يمر بثلاث مراحل: Discovery (اكتشاف FCF)، Login (إنشاء روابط VN/VF)، Data Transfer. FIP يدير الاكتشاف والتسجيل. العنونة: FPMA من الـ Fabric أو SPMA من السيرفر.",
          english:
            "FCoE process: (1) Discovery — FCFs discover each other, nodes find FCFs; (2) Login — virtual FC links created, VN_Port gets FC address and MAC; (3) Data transfer — encapsulated FC frames over CEE. FIP handles discovery/login (FIP Solicitation, Advertisement, FLOGI). Addressing: FPMA (fabric-provided MAC) or SPMA (server-provided MAC).",
          analogy: "FIP = the check-in process; FPMA = the venue assigns your badge number; SPMA = you bring your own badge.",
        },
        terms: [
          { term: "FIP Discovery", meaning: "Finds FCFs and establishes virtual links over Ethernet.", example: "CNA discovers available FCFs." },
          { term: "FIP Login", meaning: "Performs FLOGI/FDISC over Ethernet to join the fabric.", example: "VN_Port logs into the FCF." },
          { term: "FPMA", meaning: "Fabric Provided MAC Address (FC-MAP + FCID).", example: "Most common; fabric assigns the MAC." },
          { term: "SPMA", meaning: "Server Provided MAC Address (server-assigned).", example: "Server provides its own MAC." },
        ],
        examFocus: {
          mcqHints: [
            "FIP = FCoE Initialization Protocol (discovery + login).",
            "FPMA = fabric provides MAC (FC-MAP + FCID); SPMA = server provides MAC.",
          ],
          definitions: ["FPMA: Fabric Provided MAC Address derived from FC-MAP and FCID."],
          mistakes: ["Swapping FPMA (fabric-provided) and SPMA (server-provided)."],
        },
      },
      {
        id: "fcoe-benefits-stack",
        title: "FCoE Benefits & Protocol Stack",
        points: ["Fewer Adapters", "Less Cabling", "Reduced Power", "FC over Ethernet"],
        concept: {
          arabic:
            "FCoE يقلل عدد adapters وكابلات واستهلاك الطاقة والمساحة في مركز البيانات. الـ stack: FCoE PDU → Ethernet → CEE (lossless). FC layers (FC-0 to FC-4) تعمل داخل FCoE frame.",
          english:
            "FCoE reduces network adapters, cables, power consumption, and rack space in the data center. Protocol stack: SCSI/FCP → FC-2 → FCoE → Ethernet (CEE/lossless). FC protocol layers (FC-0 through FC-4) operate inside the FCoE encapsulation.",
          analogy: "One converged highway carrying both commuter (LAN) and freight (SAN) traffic with dedicated lanes (PFC).",
        },
        diagram: "fcoe-stack",
        terms: [
          { term: "FCoE PDU", meaning: "Protocol Data Unit — encapsulated FC frame in Ethernet.", example: "FC payload wrapped for CEE transport." },
          { term: "FC-MAP", meaning: "24-bit prefix in FPMA MAC address assigned by fabric.", example: "MAC = FC-MAP (24 bits) + FCID (24 bits)." },
          { term: "Lossless Ethernet", meaning: "CEE/DCB Ethernet that never drops storage frames.", example: "PFC pauses FCoE traffic class instead of dropping." },
        ],
        comparisons: [
          {
            title: "FCoE vs iSCSI vs FCIP",
            columns: ["Protocol", "Network", "Use Case", "TCP?"],
            rows: [
              ["FCoE", "Lossless Ethernet", "Converged LAN+SAN in DC", "No"],
              ["iSCSI", "Standard IP/Ethernet", "Host to block storage", "Yes"],
              ["FCIP", "IP/WAN", "Remote SAN extension", "Yes"],
            ],
          },
        ],
        examFocus: {
          mcqHints: [
            "FCoE reduces adapters, cables, power, and space.",
            "FPMA MAC = FC-MAP (24-bit) + FC address/FCID (24-bit).",
            "FCoE uses lossless Ethernet — NOT TCP/IP.",
          ],
          definitions: ["FC-MAP: 24-bit fabric-assigned prefix used in FPMA addressing."],
          mistakes: ["Running FCoE over standard lossy Ethernet without DCB/PFC."],
        },
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // WEEK 10 — NETWORKING
  // ─────────────────────────────────────────────────────────────────────────
  {
    number: 10,
    slug: "networking",
    title: "Cloud Networking",
    summary:
      "Data-center network design: traffic patterns, congestion problems, physical layouts, and modern fabrics.",
    difficulty: "Advanced",
    accent: "blue",
    topics: [
      {
        id: "dc-networking",
        title: "Data Center & Scatter-Gather",
        points: ["Data Center", "Scatter-Gather", "Intra-DC Focus"],
        concept: {
          arabic:
            "مركز البيانات منشأة لاستضافة وإدارة موارد الحوسبة الحرجة (سيرفرات، تخزين، شبكات، تبريد، طاقة). التركيز هنا على الشبكة داخل مركز البيانات وليس شبكات المزود.",
          english:
            "A data center is a facility housing critical computing resources (servers, storage, networks, power, cooling). This course focuses on networking within the data center. The scatter-gather pattern (e.g. web search) distributes one request to many servers then aggregates responses — causing synchronized bursts.",
          analogy: "A teacher asking 30 students a question at once (scatter) and all answering simultaneously (gather) — a flood at the teacher's desk.",
        },
        diagram: "clos-network",
        terms: [
          { term: "Data Center", meaning: "Facility housing servers, storage, networks, power, and cooling.", example: "Cloud provider's physical infrastructure." },
          { term: "Scatter-Gather", meaning: "Distribute a request to many nodes, then aggregate responses.", example: "A search query fanned out to many index servers." },
        ],
        examFocus: {
          mcqHints: [
            "Scatter-gather causes synchronized bursts → leads to TCP Incast.",
            "~76% of cloud DC traffic is East-West (server-to-server within DC).",
          ],
          definitions: ["Scatter-Gather: one request distributed to many servers, responses aggregated."],
          mistakes: ["Not linking scatter-gather to TCP Incast congestion."],
        },
      },
      {
        id: "traffic-characteristics",
        title: "Traffic Characteristics",
        points: ["Volume", "Locality", "Concurrent Flows", "Arrival Rate", "Flow Size"],
        concept: {
          arabic:
            "تتميز حركة مركز البيانات بعدة خصائص: الحجم، الموقعية (هل الوجهة قريبة؟)، عدد التدفقات المتزامنة، معدل الوصول، وحجم التدفق.",
          english:
            "Data-center traffic is described by volume, locality (how local the destination is), number of concurrent flows, arrival rate, and flow size (mice vs elephant flows).",
          analogy: "Like describing road traffic: how much, where it's going, how many cars at once, how fast they arrive, and trip length.",
        },
        terms: [
          { term: "Volume", meaning: "Total amount of traffic.", example: "Terabytes per second across the fabric." },
          {
            term: "Locality",
            meaning: "How close source and destination are (rack, cluster, DC, inter-DC).",
            example: "Rack 12.9%, Cluster 57.5%, DC 11.9%, Inter-DC 17.7% (typical distribution).",
          },
          { term: "Concurrent Flows", meaning: "Number of simultaneous connections.", example: "Thousands of TCP flows at once." },
          { term: "Arrival Rate", meaning: "How fast new flows/packets arrive.", example: "Bursty arrivals during scatter-gather." },
          { term: "Flow Size", meaning: "Amount of data per flow (mice vs elephant).", example: "Small RPCs (mice) vs big transfers (elephants)." },
        ],
        comparisons: [
          {
            title: "Traffic Locality (Typical %)",
            columns: ["Scope", "Percentage"],
            rows: [
              ["Rack", "12.9%"],
              ["Cluster", "57.5%"],
              ["Data Center", "11.9%"],
              ["Inter-DC", "17.7%"],
            ],
          },
        ],
        examFocus: {
          mcqHints: [
            "Know all five: volume, locality, concurrent flows, arrival rate, flow size.",
            "Most traffic is cluster-local (~57.5%).",
            "Mice = small flows; Elephant = large flows.",
          ],
          definitions: ["Flow size: data volume of a single flow (mice = small, elephant = large)."],
          mistakes: ["Forgetting locality as a traffic characteristic."],
        },
      },
      {
        id: "network-problems",
        title: "Network Problems",
        points: ["Congestion", "TCP Incast", "Isolation"],
        concept: {
          arabic:
            "أهم مشاكل الشبكة: الازدحام، وTCP Incast (انهيار الإنتاجية عند وصول ردود كثيرة متزامنة لمنفذ واحد)، ومشكلة العزل بين المستأجرين.",
          english:
            "Key problems: congestion (oversubscribed links), TCP Incast (throughput collapse when many synchronized senders overflow a switch buffer to one receiver), and isolation (keeping tenants' traffic separated/fair).",
          analogy: "TCP Incast = everyone rushing through one door at once, jamming it so nobody gets through efficiently.",
        },
        terms: [
          { term: "Congestion", meaning: "Demand exceeds link/buffer capacity, causing delay/drops.", example: "Oversubscribed uplink during peak." },
          { term: "TCP Incast", meaning: "Throughput collapse from many synchronized senders to one receiver.", example: "Scatter-gather overflowing a ToR switch buffer." },
          { term: "Isolation", meaning: "Separating/protecting tenant traffic for fairness & security.", example: "One tenant's burst not harming another." },
        ],
        examFocus: {
          mcqHints: ["TCP Incast = many-to-one synchronized bursts → buffer overflow → throughput collapse."],
          definitions: ["TCP Incast: throughput collapse caused by synchronized many-to-one traffic."],
          mistakes: ["Describing TCP Incast as one-to-many — it's many-to-one."],
        },
      },
      {
        id: "physical-layouts",
        title: "Physical Layouts",
        points: ["ToR", "EoR", "Fabric Extender", "Aggregation Switch"],
        concept: {
          arabic:
            "تخطيطات الكابلات: ToR (سويتش أعلى كل رف) يقلل الكابلات الطويلة، وEoR (سويتش نهاية الصف) يركّز الإدارة. Fabric Extender يمدد السويتش، وAggregation Switch يجمع عدة سويتشات.",
          english:
            "Cabling layouts: ToR (Top-of-Rack) places a switch in each rack (short cables, more switches); EoR (End-of-Row) centralizes switching at the row's end (longer cables, fewer switches). A fabric extender acts as a remote line card; an aggregation switch concentrates traffic from access switches.",
          analogy: "ToR = a mailbox on every floor; EoR = one mailroom per building wing.",
        },
        diagram: "network-topology",
        comparisons: [
          {
            title: "ToR vs EoR",
            columns: ["Aspect", "ToR (Top-of-Rack)", "EoR (End-of-Row)"],
            rows: [
              ["Switch location", "In each rack", "At end of the row"],
              ["Cabling", "Short, within rack", "Longer, across row"],
              ["Switch count", "More switches", "Fewer switches"],
              ["Management", "More devices to manage", "Centralized"],
            ],
          },
        ],
        examFocus: {
          mcqHints: [
            "ToR = switch per rack (short cables, more switches).",
            "EoR = switch per row (longer cables, fewer/centralized switches).",
            "Why ToR: east-west traffic, copper in-rack, modular per-rack, unified fabric ready.",
            "Why not ToR: more switches, power, STP instances, port utilization.",
            "Why EoR: fewer switches, fewer STP instances, Layer 1 rack connections.",
            "Why not EoR: expensive bulky copper, cable management challenges.",
          ],
          definitions: ["ToR: Top-of-Rack switching with a switch in every rack."],
          mistakes: ["Swapping ToR and EoR cabling/switch-count tradeoffs."],
        },
      },
      {
        id: "fabric-extender",
        title: "Fabric Extender (FEX)",
        points: ["Remote Line Card", "EoR Management", "ToR Cabling Benefits"],
        concept: {
          arabic:
            "Fabric Extender يعمل كـ line card بعيد — يمدد switch aggregation إلى داخل الرack (copper in-rack) مع إدارة مركزية. يجمع مزايا ToR (كابلات قصيرة) مع EoR (سويتشات أقل للإدارة).",
          english:
            "A Fabric Extender acts as a remote line card, extending an aggregation switch into the rack (copper stays in-rack) while keeping centralized management. It combines ToR benefits (short cabling, modular per-rack) with EoR benefits (fewer switches to manage, fewer aggregation ports, fewer STP instances).",
          analogy: "Like a remote checkout counter (FEX in each rack) controlled by one central office (aggregation switch).",
        },
        terms: [
          { term: "Fabric Extender", meaning: "Remote I/O module extending a parent switch into racks.", example: "Cisco FEX acting as remote line cards for Nexus." },
          { term: "Parent Switch", meaning: "Aggregation switch that manages FEX modules.", example: "Core/aggregation switch controlling rack FEXs." },
        ],
        examFocus: {
          mcqHints: [
            "FEX = remote line card; fewer switches to manage + in-rack copper.",
            "Combines ToR cabling benefits with EoR centralized management.",
          ],
          definitions: ["Fabric Extender: extends switch fabric into racks as remote line cards."],
          mistakes: ["Treating FEX as a fully independent switch — it's managed by a parent."],
        },
      },
      {
        id: "network-implications",
        title: "Networking Implications & Cloud Traffic Stats",
        points: ["76% East-West", "25% Annual Growth", "Virtualization Impact", "Tight I/O Deadlines"],
        concept: {
          arabic:
            "حركة مركز البيانات كبيرة و76% منها East-West (بين السيرفرات). النمو ~25% سنوياً. الافتراضية تزيد East-West traffic. التحديات: deadlines ضيقة للـ I/O، TCP Incast، والحاجة لعزل بين التطبيقات.",
          english:
            "Data-center traffic is massive and ~76% is East-West (server-to-server within the cloud DC). Traffic grows ~25% annually. Server virtualization increases East-West traffic. Implications: tight network I/O deadlines, TCP Incast congestion, need for tenant/application isolation, and difficulty of centralized per-flow control.",
          analogy: "Most traffic is coworkers talking to each other (East-West), not visitors coming in (North-South).",
        },
        terms: [
          { term: "East-West Dominance", meaning: "~76% of cloud DC traffic is server-to-server.", example: "VM-to-VM, distributed databases, scatter-gather." },
          { term: "Tight I/O Deadline", meaning: "DC apps expect low-latency network responses.", example: "Microservices RPCs with strict latency SLAs." },
        ],
        examFocus: {
          mcqHints: [
            "76% of cloud DC traffic is East-West.",
            "Virtualization increases East-West traffic.",
            "DC traffic grows ~25% per year (Cisco Global Cloud Index).",
          ],
          definitions: ["East-West traffic: server-to-server communication within the data center."],
          mistakes: ["Underestimating East-West traffic — it dominates cloud DCs."],
        },
      },
      {
        id: "network-architectures",
        title: "Tree vs Clos & Traffic Directions",
        points: ["Tree Network", "Clos Network", "East-West", "North-South"],
        concept: {
          arabic:
            "شبكة Tree تستخدم Aggregation switches لكنها تعاني من اختناق وتكلفة N². Clos (Spine-Leaf) يحل ذلك بمسارات متعددة. East-West = بين السيرفرات داخل DC (~76% من حركة السحابة). North-South = داخل/خارج DC.",
          english:
            "Tree networks connect ToR switches to aggregation switches but bottleneck at the top (expensive, hard to scale, congestion). Clos (spine-leaf) uses many small switches with equal-cost paths and high bisection bandwidth. East-West = server-to-server within DC; North-South = in/out of the data center.",
          analogy: "Tree = one narrow highway to downtown (jams); Clos = a grid of equal roads.",
        },
        diagram: "clos-network",
        comparisons: [
          {
            title: "Tree vs Clos Network",
            columns: ["Aspect", "Tree", "Clos (Spine-Leaf)"],
            rows: [
              ["Paths", "Single/limited", "Many equal-cost paths"],
              ["Bottleneck", "At aggregation/core", "Avoided (scale-out)"],
              ["Cost", "Expensive large switches", "Many cheap small switches"],
              ["Scalability", "Poor (N² problem)", "High bisection bandwidth"],
              ["Best for", "Traditional North-South", "East-West heavy workloads"],
            ],
          },
          {
            title: "East-West vs North-South Traffic",
            columns: ["Direction", "Meaning", "Example"],
            rows: [
              ["East-West", "Server-to-server inside the DC", "VM-to-VM, distributed compute"],
              ["North-South", "In/out of the data center", "Client request from the internet"],
            ],
          },
        ],
        examFocus: {
          mcqHints: [
            "Clos / spine-leaf = many equal paths → great for East-West traffic.",
            "East-West = inside DC; North-South = in/out of DC.",
            "Tree networks bottleneck at the core.",
          ],
          definitions: ["Clos network: multi-stage spine-leaf fabric with high bisection bandwidth."],
          mistakes: ["Calling East-West traffic 'in and out of the data center' — that's North-South."],
        },
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // WEEK 12 — CONTROL LAYER
  // ─────────────────────────────────────────────────────────────────────────
  {
    number: 12,
    slug: "control-layer",
    title: "Control Layer",
    summary:
      "The brain of the cloud: discovering, grading, allocating, and optimizing compute, storage, and network resources.",
    difficulty: "Advanced",
    accent: "purple",
    topics: [
      {
        id: "control-layer-role",
        title: "Control Layer Role & Managers",
        points: ["Control Layer Role", "Element Manager", "Unified Manager"],
        concept: {
          arabic:
            "طبقة التحكم تستقبل طلبات من Service Layer وتخصص الموارد (مثل VM بـ 4GB RAM). Element Manager يدير مكوناً واحداً، Unified Manager يوفر واجهة موحدة عبر compute/storage/network.",
          english:
            "The control layer receives service-layer requests and provisions resources (e.g. a VM with 4 GB RAM). It configures, monitors, and pools resources. Element managers configure single infrastructure types (storage array, network, compute). Unified managers provide a single interface via native APIs across all elements.",
          analogy: "Element manager = a department head; Unified manager = the CEO overseeing all departments.",
        },
        diagram: "control-layer",
        terms: [
          {
            term: "Element Manager",
            meaning: "Manages a single device type — config, expand capacity, troubleshoot, monitor.",
            example: "Storage array manager for RAID, LUN masking, zoning.",
          },
          {
            term: "Unified Manager",
            meaning: "Centralized management across compute, storage, network via element APIs.",
            example: "Single pane of glass discovering and provisioning all resources.",
          },
        ],
        examFocus: {
          mcqHints: ["Element manager = single domain; Unified manager = centralized across all."],
          definitions: ["Unified Manager: centralized control across all resource types."],
          mistakes: ["Confusing element (single type) with unified (all types) manager."],
        },
      },
      {
        id: "resource-discovery-management",
        title: "Resource Discovery & Management",
        points: ["Compute Discovery", "Network Discovery", "Storage Discovery"],
        concept: {
          arabic:
            "اكتشاف الموارد يجمع تفاصيل compute (blade servers, CPU, memory)، network (switch model, VLAN, VSAN, QoS, topology, zones)، وstorage (capacity, RAID, pools, drive type).",
          english:
            "Resource discovery inventories infrastructure on a schedule or on demand. Compute: blade servers, CPU speed, memory, virtual-to-physical mapping. Network: switch model, adapters, VLAN/VSAN IDs, QoS, topology, zones. Storage: system type, drive type, total/free/used capacity, RAID level, storage pools.",
          analogy: "Discovery = taking stock of the warehouse; management = running it efficiently.",
        },
        comparisons: [
          {
            title: "What Discovery Collects",
            columns: ["Domain", "Discovered Items"],
            rows: [
              ["Compute", "Blade servers, CPU speed, memory, VM-to-physical mapping"],
              ["Network", "Switch model, adapters, VLAN/VSAN, QoS, topology, zones"],
              ["Storage", "System type, drive type, capacity, RAID, pools, mappings"],
            ],
          },
        ],
        examFocus: {
          mcqHints: [
            "Discovery is scheduled periodically or triggered on infrastructure change.",
            "Network discovery includes VLAN IDs, VSAN IDs, and zones.",
          ],
          definitions: ["Resource discovery: identifying available compute, network, and storage."],
          mistakes: ["Forgetting that discovery precedes management/allocation."],
        },
      },
      {
        id: "resource-grading-allocation",
        title: "Resource Grading & Allocation",
        points: ["Gold / Silver / Bronze", "Relative", "Absolute"],
        concept: {
          arabic:
            "تصنيف الموارد بمستويات جودة (Gold/Silver/Bronze) حسب الأداء. التخصيص إما نسبي (حصص/أوزان) أو مطلق (كمية محددة ثابتة).",
          english:
            "Resource grading tiers resources by quality/performance (Gold = best, then Silver, Bronze). Allocation can be relative (shares/weights — proportional) or absolute (fixed reserved amount/limit).",
          analogy: "Grading = airline classes (first/business/economy). Relative = splitting a pizza by shares; Absolute = a guaranteed fixed number of slices.",
        },
        terms: [
          { term: "Gold/Silver/Bronze", meaning: "Service tiers ranking resource quality/performance.", example: "Gold tier on fast SSD; Bronze on slow HDD." },
          { term: "Relative Allocation", meaning: "Proportional allocation via shares/weights.", example: "VM A gets twice the shares of VM B." },
          { term: "Absolute Allocation", meaning: "Fixed guaranteed/limited amount (reservation/limit).", example: "Reserve exactly 2 GHz and 4 GB for a VM." },
        ],
        comparisons: [
          {
            title: "Relative vs Absolute Allocation",
            columns: ["Aspect", "Relative", "Absolute"],
            rows: [
              ["Basis", "Shares / weights", "Fixed amount"],
              ["Behavior", "Proportional under contention", "Guaranteed reservation/limit"],
              ["Example", "Platinum 2X vs Gold 1X shares", "2–4 GB RAM bounds; VM won't start if min unavailable"],
            ],
          },
          {
            title: "Storage Grading Examples",
            columns: ["Tier", "Drives", "Tiering", "RAID"],
            rows: [
              ["Gold", "Flash + FC + SATA", "Yes", "RAID 5"],
              ["Silver", "Flash + FC + SATA", "Yes", "RAID 1+0"],
              ["Bronze", "FC only", "No", "RAID 5"],
            ],
          },
        ],
        examFocus: {
          mcqHints: [
            "Gold > Silver > Bronze in quality.",
            "Relative = shares/proportional (Platinum 2X vs Gold 1X).",
            "Absolute: VM won't power on if minimum resources unavailable.",
          ],
          definitions: ["Relative allocation: proportional resource sharing using weights/shares."],
          mistakes: ["Mixing relative (proportional) with absolute (fixed) allocation."],
        },
      },
      {
        id: "compute-optimization",
        title: "Compute Optimization",
        points: [
          "Hyperthreading",
          "Memory Page Sharing",
          "Dynamic Memory",
          "VM Load Balancing",
          "Server Flash Caching",
        ],
        concept: {
          arabic:
            "تقنيات تحسين الحوسبة: Hyperthreading (نواة تظهر كنواتين)، مشاركة صفحات الذاكرة المتطابقة، الذاكرة الديناميكية حسب الحاجة، وموازنة أحمال الأجهزة الافتراضية بين المضيفين.",
          english:
            "Compute optimizations: hyperthreading (one core appears as two logical CPUs), memory page sharing (deduplicate identical memory pages across VMs), dynamic memory (allocate RAM to VMs on demand), and VM load balancing (distribute VMs across hosts).",
          analogy: "Hyperthreading = one chef juggling two orders; page sharing = roommates sharing identical books; dynamic memory = adjustable portions; load balancing = spreading diners across tables.",
        },
        terms: [
          { term: "Hyperthreading", meaning: "One physical core presents as two logical cores.", example: "8 cores → 16 logical CPUs." },
          { term: "Memory Page Sharing", meaning: "Deduplicates identical memory pages across VMs.", example: "Identical OS pages shared once in RAM." },
          { term: "Dynamic Memory", meaning: "Adjusts a VM's RAM allocation at runtime based on demand.", example: "Memory grows/shrinks as the VM needs." },
          { term: "VM Load Balancing", meaning: "Distributes VMs across hosts to balance load.", example: "Migrating VMs off an overloaded host." },
          { term: "Server Flash Caching", meaning: "Uses server-side flash to cache frequently accessed data.", example: "SSD cache accelerating VM I/O." },
        ],
        examFocus: {
          mcqHints: [
            "Hyperthreading = 1 core → 2 logical CPUs.",
            "Memory page sharing = deduplication of identical pages.",
          ],
          definitions: ["Memory page sharing: deduplicating identical memory pages across VMs."],
          mistakes: ["Thinking hyperthreading adds physical cores — it adds logical ones."],
        },
      },
      {
        id: "storage-optimization",
        title: "Storage Optimization",
        points: ["Thick/Thin Provisioning", "Storage Pool Rebalancing", "Tiering", "Cache Tiering"],
        concept: {
          arabic:
            "تحسين التخزين: Thin/Thick provisioning، إعادة توازن Storage Pool عند إضافة أقراص، Tiering، وCache Tiering (SSD كطبقة كاش أمام HDD).",
          english:
            "Storage optimizations: thin/thick provisioning, storage pool rebalancing when drives are added, automated tiering (hot/cold data), and cache tiering (SSD cache layer in front of slower tiers).",
          analogy: "Tiering = keeping frequently used files on your desk; cache tiering = a fast 'inbox' tray for hot items.",
        },
        terms: [
          { term: "Storage Pool Rebalancing", meaning: "Redistributes data when new drives are added to a thin pool.", example: "Adding disks triggers pool rebalance before LUN expansion." },
          { term: "Tiering", meaning: "Auto-moves data between fast and slow tiers by access frequency.", example: "Hot DB data on SSD tier, archives on HDD tier." },
          { term: "Cache Tiering", meaning: "Uses fast media (SSD) as a cache in front of slower storage.", example: "SSD cache accelerating an HDD pool." },
        ],
        examFocus: {
          mcqHints: ["Tiering = move data between tiers by 'temperature' (hot/cold)."],
          definitions: ["Tiering: automatically relocating data across storage tiers by access frequency."],
          mistakes: ["Confusing tiering (data placement) with cache tiering (SSD cache layer)."],
        },
      },
      {
        id: "network-optimization",
        title: "Network Optimization & Provisioning",
        points: [
          "Limit and Share",
          "Traffic Shaping",
          "Link Aggregation",
          "NIC Teaming",
          "Multipathing",
          "Resource Provisioning",
        ],
        concept: {
          arabic:
            "تحسين الشبكة: Limit and Share، Traffic Shaping، Link Aggregation، NIC Teaming، Multipathing. Resource Provisioning يخصص الموارد من graded pools حسب service catalog.",
          english:
            "Network optimizations: limit-and-share policies, traffic shaping (rate limits per tenant), link aggregation, NIC teaming, and multipathing. Resource provisioning allocates from graded pools per the service catalog/template.",
          analogy: "Link aggregation = merging several lanes into a wider road; multipathing = multiple routes to the same destination for safety.",
        },
        terms: [
          { term: "Limit and Share", meaning: "Network bandwidth policies limiting or sharing traffic per tenant/client.", example: "Fair share across VMs on a host." },
          { term: "Traffic Shaping", meaning: "Controls bandwidth usage by limiting/prioritizing rates.", example: "Capping backup traffic to 100 Mbps." },
          { term: "Link Aggregation", meaning: "Combines multiple physical links into one logical link.", example: "Four 10G links bonded into 40G." },
          { term: "NIC Teaming", meaning: "Groups NICs for higher throughput and failover.", example: "Two NICs teamed for redundancy." },
          { term: "Multipathing", meaning: "Multiple physical paths to storage for redundancy/balancing.", example: "Two HBAs reaching one LUN via two paths." },
          { term: "Resource Provisioning", meaning: "Allocating resources to workloads (manual or automated).", example: "Auto-provisioning a VM with CPU, RAM, storage, network." },
        ],
        examFocus: {
          mcqHints: [
            "Link aggregation = more bandwidth + redundancy by bonding links.",
            "Multipathing = multiple paths to STORAGE (redundancy/load balancing).",
            "NIC teaming = grouping NICs for failover/throughput.",
          ],
          definitions: ["Multipathing: using multiple paths between host and storage for redundancy and load balancing."],
          mistakes: ["Confusing NIC teaming (NICs/LAN) with multipathing (paths to storage)."],
        },
      },
      {
        id: "provisioning-workflow",
        title: "Resource Provisioning Workflow",
        points: ["Discovery", "Grading", "Allocation", "Provisioning", "Monitoring"],
        concept: {
          arabic:
            "سير عمل التخصيص: 1) Discovery لمعرفة الموارد، 2) Grading لتصنيفها (Gold/Silver/Bronze)، 3) Allocation (relative أو absolute)، 4) Provisioning حسب service catalog، 5) Monitoring للأداء والسعة.",
          english:
            "The provisioning workflow: (1) Discovery inventories available resources, (2) Grading categorizes pools by performance/capacity/availability, (3) Allocation assigns resources (relative shares or absolute bounds), (4) Provisioning creates VMs/volumes/networks per the service catalog, (5) Monitoring tracks performance, availability, and capacity.",
          analogy: "Like hiring: inventory candidates (discovery), rank by skill (grading), assign roles (allocation), onboard (provisioning), and review performance (monitoring).",
        },
        diagram: "control-layer",
        terms: [
          { term: "Service Catalog", meaning: "Predefined resource templates consumers can request.", example: "Gold VM: 4 GB RAM, 80 GB HDD, RAID 5 storage." },
          { term: "Service Instance", meaning: "A provisioned VM or service for a consumer.", example: "Customer's running VM with assigned resources." },
          { term: "Resource Pooling", meaning: "Aggregating physical resources for dynamic allocation.", example: "CPU/memory pool shared across VMs." },
        ],
        examFocus: {
          mcqHints: [
            "Workflow order: Discovery → Grading → Allocation → Provisioning.",
            "Service catalog defines what consumers can request.",
            "Control layer receives service-layer requests (e.g. VM with 4 GB RAM).",
          ],
          definitions: ["Service catalog: predefined offerings for cloud resource requests."],
          mistakes: ["Skipping discovery before provisioning — resources must be inventoried first."],
        },
      },
      {
        id: "element-manager-details",
        title: "Element Manager Capabilities",
        points: ["Initial Config", "Expand Capacity", "Troubleshoot", "Monitor"],
        concept: {
          arabic:
            "Element Manager يدير مكوناً واحداً: إعداد أولي (RAID، LUN masking، zoning، VLANs)، توسيع السعة عند إضافة موارد، استكشاف الأخطاء، ومراقبة الأداء والتوفر والسعة والأمان.",
          english:
            "An element manager handles a single infrastructure type: initial configuration (RAID, LUN masking, zoning, VLANs, guest OS install), capacity expansion (detect and add new resources to pools), troubleshooting, and monitoring performance, availability, capacity, and security.",
          analogy: "A specialist mechanic for one type of vehicle — knows every detail of that component.",
        },
        terms: [
          { term: "Initial Configuration", meaning: "First-time setup of an infrastructure element.", example: "Configure RAID 5, create LUNs, set up zoning." },
          { term: "Capacity Expansion", meaning: "Detect newly added hardware and add to pools.", example: "New drives auto-added to storage pool." },
        ],
        examFocus: {
          mcqHints: [
            "Element manager tasks: config, expand, troubleshoot, monitor.",
            "Storage element manager: RAID, LUN masking. Network: VLANs, zoning.",
          ],
          definitions: ["Element manager: software managing a single infrastructure component type."],
          mistakes: ["Expecting element manager to manage all resource types — that's unified manager."],
        },
      },
    ],
  },
];

// ── Derived helpers ────────────────────────────────────────────────────────

export function getWeek(slug: string): Week | undefined {
  return weeks.find((w) => w.slug === slug);
}

export function getWeekByNumber(num: number): Week | undefined {
  return weeks.find((w) => w.number === num);
}

export const totalTopics = weeks.reduce((sum, w) => sum + w.topics.length, 0);

export function lessonCount(week: Week): number {
  return week.topics.length;
}
