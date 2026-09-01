import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt =
  "Mirian Porto, candidata a Deputada Estadual pelo Rio de Janeiro, número 55333";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const [logoData, fontData] = await Promise.all([
    readFile(join(process.cwd(), "public/assets/logo2.png"), "base64"),
    readFile(
      join(
        process.cwd(),
        "public/fonts/made/MADE TOMMY Bold_PERSONAL USE.otf",
      ),
    ),
  ]);

  return new ImageResponse(
    <div
      style={{
        alignItems: "center",
        background: "linear-gradient(145deg, #d0187c 0%, #a51e7e 58%, #1c3183 100%)",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        justifyContent: "center",
        overflow: "hidden",
        position: "relative",
        width: "100%",
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(124, 174, 208, 0.22)",
          borderRadius: 999,
          display: "flex",
          height: 380,
          position: "absolute",
          right: -130,
          top: -170,
          width: 380,
        }}
      />
      <div
        style={{
          backgroundColor: "rgba(28, 49, 131, 0.28)",
          borderRadius: 999,
          display: "flex",
          bottom: -210,
          height: 460,
          left: -120,
          position: "absolute",
          width: 460,
        }}
      />
      <img
        alt=""
        height={263}
        src={`data:image/png;base64,${logoData}`}
        style={{
          height: 263,
          position: "relative",
          width: 700,
        }}
        width={700}
      />
      <div
        style={{
          color: "white",
          display: "flex",
          fontFamily: "Made Tommy",
          fontSize: 32,
          fontWeight: 800,
          letterSpacing: -0.5,
          marginTop: 26,
          position: "relative",
        }}
      >
        Nossa terra tem força. Experiência de quem já fez.
      </div>
    </div>,
    {
      ...size,
      fonts: [
        {
          name: "Made Tommy",
          data: fontData,
          style: "normal",
          weight: 700,
        },
      ],
    },
  );
}
