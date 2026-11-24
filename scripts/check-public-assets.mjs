import { readdir } from "node:fs/promises";
import { extname, join, relative, sep } from "node:path";

const allowedProjectMedia = new Set([
  ".avif",
  ".gif",
  ".jpeg",
  ".jpg",
  ".mp4",
  ".png",
  ".vtt",
  ".webm",
  ".webp",
]);
const designOrArchive =
  /\.(?:stl|3mf|step|stp|iges|igs|glb|gltf|obj|ply|fbx|dae|usd[acz]?|blend\d*|fcstd\d*|dxf|dwg|3dm|f3[dz]|sldprt|sldasm|ipt|iam|scad|gcode|gerber|kicad_pcb|zip|7z|rar|tar|tgz|gz|bz2|xz)$/i;

async function check(directory, root) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isSymbolicLink())
      throw new Error(`Unexpected linked public asset: ${path}`);
    if (entry.isDirectory()) {
      await check(path, root);
      continue;
    }
    const projectAsset = relative(root, path).startsWith(`projects${sep}`);
    if (
      designOrArchive.test(entry.name) ||
      (root === "public" &&
        projectAsset &&
        !allowedProjectMedia.has(extname(path).toLowerCase()))
    ) {
      throw new Error(
        `Design, archive, or unsupported project asset in the site: ${path}`,
      );
    }
  }
}

for (const root of process.argv.slice(2)) await check(root, root);
