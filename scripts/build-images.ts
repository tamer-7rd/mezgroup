import { execFileSync } from "node:child_process";
import { mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

type Crop = [left: number, top: number, width: number, height: number];
const registry: string[] = [];
const staff = readdirSync("MEZ_Photos/Staff");

function build(name: string, source: string, crop?: Crop) {
  const input = "MEZ_Photos/" + source;
  const info = execFileSync("sips", ["-g", "pixelWidth", "-g", "pixelHeight", input], { encoding: "utf8" });
  const w = Number(info.match(/pixelWidth: (\d+)/)?.[1]);
  const h = Number(info.match(/pixelHeight: (\d+)/)?.[1]);
  const [x, y, width, height] = crop ?? [0, 0, w, h];
  if (!w || !h || x + width > w || y + height > h) throw new Error(`Invalid crop for ${source}`);

  const hero = name.startsWith("hero/") || name.startsWith("second-hero/");
  const widths = [640, 960, 1280, 1920, ...(hero ? [2560] : [])].filter((n) => n <= width);
  if (name.startsWith("team/") && !widths.includes(width)) widths.push(width);
  const largest = widths.at(-1);
  if (!largest) throw new Error(`Source too small: ${source}`);

  const path = "/images/" + name;
  mkdirSync(dirname("public" + path), { recursive: true });
  for (const size of widths) {
    execFileSync("cwebp", [
      "-quiet", "-q", hero ? "79" : "81",
      ...(crop ? ["-crop", ...crop.map(String)] : []),
      "-resize", String(size), String(Math.round(size * height / width)),
      input, "-o", `public${path}-${size}.webp`,
    ]);
  }
  const key = name.replace(/[-/](\w)/g, (_, letter: string) => letter.toUpperCase());
  registry.push(`  ${key}: { path: "${path}", width: ${largest}, height: ${Math.round(largest * height / width)}, widths: [${widths.join(", ")}] },`);
}

build("hero/boardroom", "01_Hero/AI_Hero_boardroom.jpg");
build("hero/mobile", "01_Hero/Vertical/AI_Hero_boardroom_mobile_01.jpg");
// First frames from `pnpm videos`: posters for the three hero video variants.
for (const variant of ["desktop", "tablet", "mobile"]) {
  build("hero/poster-" + variant, `Videos/posters/${variant}.png`);
}
build("second-hero/meeting", "02_SecondHero/AI_SecondHero_meeting.jpg");
build("second-hero/mobile", "02_SecondHero/Vertical/AI_SecondHero_meeting_mobile_01.jpg");
for (const value of ["quality", "reliability", "service"]) {
  build("values/" + value, `04_CompanyValues/AI_Values_${value}.jpg`);
}

for (const [segment, files] of Object.entries({
  B2G: ["ExecutiveOffice", "HearingHall", "Reception"],
  B2B: ["CorporateLounge", "MeetingRoom", "office_fitout"],
  B2C: ["HomeOffice", "LivingRoom", "home_office"],
})) {
  files.forEach((file, index) => build(`segments/${segment.toLowerCase()}-${index + 1}`, `05_Segments/${segment}/AI_${segment}_${file}.jpg`));
}

const institutions = {
  justice: "Adliyye_Nazirliyi", accounts: "Hesablama_Palatasi", transport: "Reqemsal_Inkisaf_ve_Neqliyyat",
  defense: "Mudafie_Senayesi", energy: "Energetika_Nazirliyi", diaspora: "Diaspor_Komitesi",
  medicine: "Tibb_Universiteti", sciences: "AMEA_Institutlari", administration: "Dovlet_Idareecilik_Akademiyasi",
  appeal: "Baki_Apellyasiya_Mehkemesi",
};
Object.entries(institutions).forEach(([name, file], index) => {
  const number = String(index + 1).padStart(2, "0");
  build("projects/" + name, `06_FeaturedProjects/10_Vedomstva/${number}_${file}/AI_${file}_01.png`);
});

const groups = {
  "office-furniture": "Ofis_mebeli_masalar", seating: "Kreslo_oturacaqlar", cabinets: "Sened_ve_metal_dolablar",
  medical: "Tibbi_mebel", classroom: "Sinif_mebeli", laboratory: "Laboratoriya_mebeli",
  blinds: "Jaluz_inventar", equipment: "Avadanliq_inventar",
};
Object.entries(groups).forEach(([name, file], index) => {
  const base = `20_Generated_AI/0${index + 1}_${file}/AI_${file}`;
  build("categories/" + name, `07_ProductCategories/AI_${file}_01.jpg`);
  build("products/" + name, base + "_01.jpg");
  build("services/" + name, base + "_02.jpg");
});
build("services/large-room", "02_SecondHero/AI_SecondHero_large_room.jpg");
build("brand/wood-leather", "08_BrandCulture/BrandCulture_wood_leather.jpg");
build("culture/spaces", "01_Hero/AI_Hero_lobby.jpg", [1110, 0, 1620, 2160]);
// The "spaces" story cross-fades through more interiors, cropped 3:4 like the lobby frame.
for (const [name, source, left] of [
  ["lounge", "05_Segments/B2B/AI_B2B_CorporateLounge.jpg", 791],
  ["executive", "05_Segments/B2G/AI_B2G_ExecutiveOffice.jpg", 525],
  ["living-room", "05_Segments/B2C/AI_B2C_LivingRoom.jpg", 500],
  ["reception", "05_Segments/B2G/AI_B2G_Reception.jpg", 525],
  ["hearing-hall", "05_Segments/B2G/AI_B2G_HearingHall.jpg", 525],
] as const) {
  build("culture/spaces-" + name, source, [left, 0, 1350, 1800]);
}
build("culture/detail", "08_BrandCulture/BrandCulture_leather_seam.jpg", [300, 0, 1800, 1800]);
build("culture/conversation", "01_Hero/AI_Hero_conference.jpg", [1110, 0, 1620, 2160]);
build("culture/team", "08_BrandCulture/MEZ_Culture_Team_Group.jpg", [276, 0, 1968, 1968]);

// Match the actual filenames, including decomposed accents and the space before .PNG.
function portrait(name: string, crop: Crop) {
  const files = staff.filter((file) => file.normalize().startsWith(name + " ") && file.endsWith(".PNG"));
  if (files.length !== 1) throw new Error(`Expected one portrait for ${name}`);
  build("team/" + name.toLowerCase().replace("ə", "e"), "Staff/" + files[0], crop);
}
portrait("Zaur", [88, 300, 664, 830]);
portrait("Nizami", [280, 0, 752, 940]);
portrait("Xəqani", [222, 0, 756, 945]);
// Prepared 4:5 master adds headroom using the original background, leaving the original portrait intact.
build("team/renat", "Staff/renat-web-master.png");
portrait("Sevinc", [446, 0, 752, 940]);

writeFileSync("app/content/images.ts", `// Generated by pnpm images. Keep the registry with the optimized files.
export const images = {
${registry.join("\n")}
} as const;
`);
console.log(`Built ${registry.length} responsive images.`);
