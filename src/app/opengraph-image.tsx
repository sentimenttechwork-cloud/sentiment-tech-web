import { ImageResponse } from "next/og";

export const alt =
  "Sentiment Tech — Custom Software Development, AI Solutions & IT Consulting";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FFFFFF",
          padding: "64px 72px",
          borderTop: "10px solid #E30613",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "10px",
                backgroundColor: "#151515",
                color: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                fontWeight: 800,
              }}
            >
              ST
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "26px",
                  fontWeight: 800,
                  color: "#151515",
                  letterSpacing: "-0.02em",
                }}
              >
                SENTIMENT TECH
              </span>
              <span
                style={{
                  fontSize: "14px",
                  fontWeight: 700,
                  color: "#E30613",
                  letterSpacing: "0.14em",
                }}
              >
                IT &amp; BUSINESS OPS.
              </span>
            </div>
          </div>
          <span
            style={{
              fontSize: "16px",
              fontWeight: 600,
              color: "#626262",
              border: "1px solid #E5E7EB",
              borderRadius: "9999px",
              padding: "8px 18px",
            }}
          >
            www.sentimenttech.net
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "58px",
              fontWeight: 800,
              color: "#151515",
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              maxWidth: "960px",
            }}
          >
            Building Technology That Moves Business Forward.
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#626262",
              lineHeight: 1.4,
              maxWidth: "900px",
            }}
          >
            Custom Software Development • Web &amp; Mobile Apps • AI &amp; Machine
            Learning • Cloud &amp; DevOps • Business Automation
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #E5E7EB",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#626262",
          }}
        >
          <span>Global IT Services &amp; Software Engineering</span>
          <span style={{ color: "#E30613", fontWeight: 700 }}>
            sentimenttech@sentimenttech.net
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}


