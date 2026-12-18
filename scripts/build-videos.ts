import { execFileSync } from "node:child_process";
import { mkdirSync, statSync } from "node:fs";

// Hero video masters stay local in MEZ_Photos/Videos (outside Git). Requires ffmpeg.
// Writes public/videos/hero-<variant>.mp4 and a full-size first frame per variant
// to MEZ_Photos/Videos/posters/, which `pnpm images` turns into the WebP posters.
type Variant = { source: string; width: number; height: number; crf: number; maxrate: string };

const variants: Record<string, Variant> = {
  desktop: { source: "MEZ-Hero-HQ60-Desktop-16x9.mp4", width: 1920, height: 1080, crf: 26, maxrate: "2.2M" },
  tablet: { source: "MEZ-Hero-HQ60-Tablet-4x5.mp4", width: 1440, height: 1800, crf: 26, maxrate: "2.2M" },
  mobile: { source: "MEZ-Hero-HQ60-Mobile-9x16.mp4", width: 1080, height: 1920, crf: 27, maxrate: "1.6M" },
};
// Settings chosen on 100% crops (18.12.2026): CRF 23 was twice the size with no visible gain,
// CRF 28 and a 720p mobile file visibly soften the mesh and the cut patterns.

// 30 fps is plenty for a slow background loop and roughly halves the bitrate the 60 fps masters need.
const fps = 30;
// The masters are 10-bit HLG in BT.2020. HLG is built to look right on SDR screens, so mapping
// the primaries to BT.709 (no tone curve) keeps the colours; this ffmpeg has no zscale anyway.
const sdr = "colorspace=all=bt709:iall=bt2020:itrc=bt2020-10:format=yuv420p";

mkdirSync("public/videos", { recursive: true });
mkdirSync("MEZ_Photos/Videos/posters", { recursive: true });

for (const [name, { source, width, height, crf, maxrate }] of Object.entries(variants)) {
  const input = "MEZ_Photos/Videos/" + source;
  const output = `public/videos/hero-${name}.mp4`;
  execFileSync("ffmpeg", [
    "-hide_banner", "-loglevel", "error", "-y", "-i", input,
    "-an", "-map_metadata", "-1",
    "-vf", `${sdr},fps=${fps},scale=${width}:${height}:flags=lanczos`,
    "-c:v", "libx264", "-preset", "veryslow", "-tune", "film", "-profile:v", "high",
    "-crf", String(crf), "-maxrate", maxrate, "-bufsize", maxrate.replace(/[\d.]+/, (n) => String(Number(n) * 2)),
    "-g", String(fps * 2),
    "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709",
    "-movflags", "+faststart",
    output,
  ], { stdio: "inherit" });
  // The poster is the first frame, so the switch from poster to video is invisible.
  execFileSync("ffmpeg", [
    "-hide_banner", "-loglevel", "error", "-y", "-i", input, "-frames:v", "1", "-vf", sdr,
    `MEZ_Photos/Videos/posters/${name}.png`,
  ], { stdio: "inherit" });
  console.log(`${output}: ${(statSync(output).size / 1e6).toFixed(2)} MB`);
}
console.log("Run pnpm images to rebuild the WebP posters.");
