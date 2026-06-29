"use client";

import Image from "next/image";
import Link from "next/link";

type Service = "Web" | "Branding" | "SEO" | "Marketing" | "AI";

const SERVICE_COLOR: Record<Service, string> = {
  Web:       "#1A7FFF",
  Branding:  "#FF3CAC",
  SEO:       "#22C55E",
  Marketing: "#F97316",
  AI:        "#7B2FF7",
};

function ServiceIcon({ type }: { type: Service }) {
  const base = {
    width: 11, height: 11,
    viewBox: "0 0 12 12",
    fill: "none" as const,
    stroke: "white",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  if (type === "Web") return (
    <svg {...base}>
      <rect x="1" y="1.5" width="10" height="7" rx="1.5" strokeWidth="1.2" />
      <path d="M4 8.5v1.5M3.5 10h5" strokeWidth="1.2" />
    </svg>
  );

  if (type === "Branding") return (
    <svg {...base}>
      <circle cx="6" cy="6" r="4.5" strokeWidth="1.2" />
      <circle cx="4"   cy="5"   r="0.9" fill="white" stroke="none" />
      <circle cx="8"   cy="5"   r="0.9" fill="white" stroke="none" />
      <circle cx="6"   cy="8.5" r="0.9" fill="white" stroke="none" />
    </svg>
  );

  if (type === "SEO") return (
    <svg {...base}>
      <circle cx="5.2" cy="5.2" r="3.5" strokeWidth="1.2" />
      <path d="M7.7 7.7L10.5 10.5" strokeWidth="1.5" />
    </svg>
  );

  if (type === "Marketing") return (
    <svg {...base}>
      <path d="M1.5 8.5L3.5 6L5.5 7.5L7.5 4.5L10.5 5" strokeWidth="1.3" />
    </svg>
  );

  // AI
  return (
    <svg {...base}>
      <path d="M6 1.5L7.1 4.9L10.5 6L7.1 7.1L6 10.5L4.9 7.1L1.5 6L4.9 4.9Z" strokeWidth="1.1" />
    </svg>
  );
}

const CLIENTS: { name: string; logo: string; service: Service }[] = [
  { name: "A Convention Centre",  logo: "/assets/images/clients/a-convetion-centre.jpg", service: "Web"       },
  { name: "APCRDA",               logo: "/assets/images/clients/apcrda.jpg",              service: "Branding"  },
  { name: "APYP",                 logo: "/assets/images/clients/apyp.jpg",                service: "Marketing" },
  { name: "Biz Review",           logo: "/assets/images/clients/biz-review.jpg",          service: "SEO"       },
  { name: "Cherry's",             logo: "/assets/images/clients/cherrys.jpg",             service: "Branding"  },
  { name: "City Online",          logo: "/assets/images/clients/cityonline.jpg",          service: "Web"       },
  { name: "Cream Stone",          logo: "/assets/images/clients/cream-stone.jpg",         service: "Branding"  },
  { name: "Daily Report",         logo: "/assets/images/clients/dailyreport.jpg",         service: "Marketing" },
  { name: "Durga Ghree",          logo: "/assets/images/clients/durga-ghree.jpg",         service: "Branding"  },
  { name: "KL University",        logo: "/assets/images/clients/kl-university.jpg",       service: "Web"       },
  { name: "Krishna University",   logo: "/assets/images/clients/krishna-university.jpg",  service: "SEO"       },
  { name: "MDK Sons Jewellers",   logo: "/assets/images/clients/mdk-sons-jewellers.jpg",  service: "Branding"  },
  { name: "MVR Mall",             logo: "/assets/images/clients/mvr-mall.jpg",            service: "Marketing" },
  { name: "Nagarjuna University", logo: "/assets/images/clients/nagarjuna-university.jpg",service: "Web"       },
  { name: "Radhamadhav Toyota",   logo: "/assets/images/clients/radhamadhav-toyota.jpg",  service: "Marketing" },
  { name: "Reliance",             logo: "/assets/images/clients/reliance.jpg",            service: "Web"       },
  { name: "Rolex",                logo: "/assets/images/clients/rolex.png",               service: "Branding"  },
  { name: "Street Directory",     logo: "/assets/images/clients/streetdirectory.jpg",     service: "Web"       },
];

function MacFolder({ client }: { client: typeof CLIENTS[number] }) {
  return (
    <Link href="/work" className="group flex flex-col items-center gap-2 outline-none cursor-pointer select-none">

      {/* ── Folder shell: 140 × 128 px ── */}
      <div style={{ position: "relative", width: 140, height: 128 }}>

        {/* Tab — top-left tongue */}
        <div style={{
          position: "absolute",
          top: 0, left: 6,
          width: 52, height: 22,
          background: "linear-gradient(135deg, #7DC2FC 0%, #58A8F6 100%)",
          borderRadius: "7px 8px 0 0",
          zIndex: 1,
        }} />

        {/* Folder body */}
        <div style={{
          position: "absolute",
          top: 18, left: 0,
          width: 140, height: 110,
          background: "linear-gradient(180deg, #5BAEF4 0%, #3D84EC 55%, #2B6AD6 100%)",
          borderRadius: "0 10px 10px 10px",
          boxShadow:
            "0 8px 24px rgba(40,100,210,0.38)," +
            "0 2px 6px rgba(0,0,0,0.14)," +
            "inset 0 1px 0 rgba(255,255,255,0.18)",
          zIndex: 1,
        }} />

        {/* Inner highlight line at top of body */}
        <div style={{
          position: "absolute",
          top: 18, left: 0,
          width: 140, height: 26,
          background: "linear-gradient(180deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0) 100%)",
          borderRadius: "0 10px 0 0",
          zIndex: 2,
          pointerEvents: "none",
        }} />

        {/* White paper — slides up on hover */}
        <div
          className="transition-transform duration-300 ease-out group-hover:-translate-y-3"
          style={{
            position: "absolute",
            top: 30, left: 15,
            width: 110, height: 82,
            background: "#ffffff",
            borderRadius: "5px 5px 3px 3px",
            boxShadow:
              "0 2px 8px rgba(0,0,0,0.18)," +
              "inset 0 1px 0 rgba(255,255,255,0.9)",
            zIndex: 3,
          }}
        >
          {/* Client logo centred in paper */}
          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "100%",
            height: "100%",
            padding: "8px 10px",
          }}>
            <Image
              src={client.logo}
              alt={client.name}
              width={90}
              height={60}
              style={{ objectFit: "contain", maxWidth: "100%", maxHeight: "60px" }}
            />
          </div>

          {/* Service badge */}
          <div style={{
            position: "absolute",
            bottom: 5, right: 5,
            width: 20, height: 20,
            borderRadius: "50%",
            background: SERVICE_COLOR[client.service],
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 1px 4px rgba(0,0,0,0.22)",
          }}>
            <ServiceIcon type={client.service} />
          </div>
        </div>

        {/* Front-depth overlay — covers lower portion of paper for realism */}
        <div style={{
          position: "absolute",
          bottom: 0, left: 0,
          width: 140, height: 52,
          background:
            "linear-gradient(180deg, rgba(36,84,192,0) 0%, rgba(28,64,172,0.72) 100%)",
          borderRadius: "0 0 10px 10px",
          zIndex: 4,
          pointerEvents: "none",
        }} />
      </div>

      {/* Label */}
      <span style={{
        fontSize: 11,
        fontWeight: 500,
        color: "#333",
        textAlign: "center",
        lineHeight: 1.35,
        maxWidth: 128,
        display: "block",
      }}>
        {client.name}
      </span>
    </Link>
  );
}

export default function ClientFolderGrid() {
  return (
    <div style={{
      width: "100%",
      height: "100%",
      display: "flex",
      flexDirection: "column",
      padding: "clamp(20px, 3vh, 36px) clamp(24px, 4vw, 60px) clamp(16px, 2vh, 28px)",
      boxSizing: "border-box",
    }}>

      {/* Section header */}
      <div style={{ marginBottom: "clamp(16px, 2.5vh, 28px)", flexShrink: 0 }}>
        <p style={{
          fontSize: 11, fontWeight: 600,
          letterSpacing: "0.24em", textTransform: "uppercase",
          color: "#FF3CAC", margin: "0 0 6px",
        }}>
          Our Work
        </p>
        <h2 style={{
          margin: 0,
          fontSize: "clamp(22px, 2.6vw, 40px)",
          fontWeight: 800,
          letterSpacing: "-0.04em",
          lineHeight: 1,
          color: "#111",
        }}>
          Client projects
        </h2>
      </div>

      {/* 3 × 6 folder grid */}
      <div style={{
        flex: 1,
        display: "grid",
        gridTemplateColumns: "repeat(6, 1fr)",
        gridTemplateRows: "repeat(3, 1fr)",
        gap: "clamp(12px, 2vh, 24px) clamp(8px, 1vw, 16px)",
        alignItems: "center",
        justifyItems: "center",
        minHeight: 0,
      }}>
        {CLIENTS.map((client) => (
          <MacFolder key={client.name} client={client} />
        ))}
      </div>
    </div>
  );
}
