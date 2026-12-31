import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0A0A0A",
          border: "4px solid #7A1F2B",
          color: "#FAFAFA",
          fontSize: 26,
          fontWeight: 900,
          letterSpacing: -1,
          fontFamily: "Arial, sans-serif",
        }}
      >
        M.A
      </div>
    ),
    size,
  );
}
