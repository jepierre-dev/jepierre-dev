import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

const PLATE_POINTS = "6,6 90,6 112,28 112,112 18,112 6,100";
const J_PATH = "M 39 28 H 58 V 84 L 44 98 H 27 L 15 86 V 65 H 33 V 79 H 39 V 28 Z";
const P_PATH =
  "M 54 28 H 89 L 102 41 V 62 L 89 75 H 73 V 98 H 54 V 28 Z M 73 43 V 60 H 84 V 43 H 73 Z";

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
          backgroundColor: "#F4F3EE",
          padding: 14,
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 128 128"
          width="152"
          height="152"
        >
          <g transform="translate(9, 9)">
            <polygon
              points={PLATE_POINTS}
              fill="#FF4D00"
              stroke="#0D0D0D"
              strokeWidth="4.5"
            />
          </g>
          <polygon
            points={PLATE_POINTS}
            fill="#0D0D0D"
            stroke="#0D0D0D"
            strokeWidth="5"
          />
          <rect x="15" y="15" width="7" height="5" fill="#FF4D00" />
          <rect x="25" y="15" width="12" height="5" fill="#F4F3EE" />
          <g transform="translate(5, 5)">
            <path d={J_PATH} fill="#0047D6" />
          </g>
          <path d={J_PATH} fill="#F4F3EE" />
          <path
            fillRule="evenodd"
            d={P_PATH}
            fill="#FF4D00"
            stroke="#0D0D0D"
            strokeWidth="7"
          />
        </svg>
      </div>
    ),
    { ...size }
  );
}
