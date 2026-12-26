import { ImageResponse } from "next/og";
import { BRAND_MARK_PATH } from "@/components/BrandMark";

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
          background: "#21161B",
        }}
      >
        <svg width="40" height="50" viewBox="22 28 494 608" fill="#E3BC6A">
          <path d={BRAND_MARK_PATH} />
        </svg>
      </div>
    ),
    size,
  );
}
