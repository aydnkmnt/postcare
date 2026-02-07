import { ImageResponse } from "next/og"

export const runtime = "edge"

export const alt = "Postcare - Professional Post-Care Instructions Platform"
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = "image/png"

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "linear-gradient(135deg, #f0fdf4 0%, #ffffff 40%, #eff6ff 100%)",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "60px",
        }}
      >
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "40px" }}>
          <svg
            width="64"
            height="64"
            viewBox="0 0 40 40"
            fill="none"
          >
            <path
              d="M8 8C8 5.79 9.79 4 12 4H28C30.21 4 32 5.79 32 8V24C32 26.21 30.21 28 28 28H14L8 34V28V8Z"
              fill="#10B981"
            />
            <path d="M20 10V22" stroke="#1a1a1a" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M14 16H26" stroke="#1a1a1a" strokeWidth="3.5" strokeLinecap="round" />
          </svg>
          <div style={{ display: "flex", fontSize: "48px", fontWeight: 700 }}>
            <span style={{ color: "#1a1a1a" }}>Post</span>
            <span style={{ color: "#10B981" }}>care</span>
          </div>
        </div>

        {/* Tagline */}
        <div
          style={{
            fontSize: "36px",
            fontWeight: 700,
            color: "#111827",
            textAlign: "center",
            lineHeight: 1.3,
            maxWidth: "800px",
            marginBottom: "24px",
          }}
        >
          Post-Care Instructions Platform for Aesthetic Clinics
        </div>

        <div
          style={{
            fontSize: "22px",
            color: "#6b7280",
            textAlign: "center",
            lineHeight: 1.5,
            maxWidth: "700px",
            marginBottom: "40px",
          }}
        >
          Create a link in 30 seconds. Send via WhatsApp. Track patient views.
        </div>

        {/* Feature pills */}
        <div style={{ display: "flex", gap: "16px" }}>
          {["Custom Templates", "View Tracking", "WhatsApp Sharing", "Clinic Branding"].map(
            (feature) => (
              <div
                key={feature}
                style={{
                  background: "#10B981",
                  color: "white",
                  padding: "10px 24px",
                  borderRadius: "9999px",
                  fontSize: "16px",
                  fontWeight: 600,
                }}
              >
                {feature}
              </div>
            )
          )}
        </div>

        {/* URL */}
        <div
          style={{
            position: "absolute",
            bottom: "40px",
            fontSize: "18px",
            color: "#9ca3af",
          }}
        >
          postcare.link
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
