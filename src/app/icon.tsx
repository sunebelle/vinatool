import { ImageResponse } from "next/og";

// Image metadata
export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

// Image generation
export default function Icon() {
  return new ImageResponse(
    (
      // ImageResponse JSX element
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "transparent",
        }}
      >
        {/* Draw the geometric brand logo */}
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Hexagon (Primary brand blue) */}
          <path
            d="M12 2L21.5 7.5v11L12 22L2.5 18.5v-11L12 2z"
            stroke="#183c80"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Inner Gear Teeth (Slate Gray) */}
          <circle
            cx="12"
            cy="12"
            r="5"
            stroke="#64748b"
            strokeWidth="1.5"
            strokeDasharray="2 2"
          />
          {/* Central Stylized Caliper V-shape (Accent Orange) */}
          <path
            d="M8 9l4 7l4-7"
            stroke="#f37435"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    ),
    // ImageResponse options
    {
      ...size,
    }
  );
}
