import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0F1B33 0%, #070B12 100%)",
          borderRadius: 40,
          border: "4px solid rgba(34, 211, 238, 0.55)",
        }}
      >
        <svg
          width="124"
          height="124"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            x="15"
            y="15"
            width="34"
            height="34"
            rx="2"
            stroke="#D4A373"
            strokeWidth="3.8"
          />
          <rect
            x="15"
            y="15"
            width="34"
            height="34"
            rx="2"
            transform="rotate(45 32 32)"
            stroke="#22D3EE"
            strokeWidth="3.8"
          />
          <polygon points="32,24 40,32 32,40 24,32" fill="#22D3EE" />
          <circle cx="32" cy="32" r="2.8" fill="#070B12" />
        </svg>
      </div>
    ),
    {
      ...size,
    },
  );
}
