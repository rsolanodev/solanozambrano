import { spawn } from "node:child_process";
import { existsSync, readFileSync, statSync } from "node:fs";
import { mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const dataPath = path.join(root, "src/lib/alaia-body.json");
const parts = JSON.parse(readFileSync(dataPath, "utf8"));
const ffmpeg = process.env.FFMPEG || "ffmpeg";
const force = process.argv.includes("--force");
const onlyArg = process.argv.find((arg) => arg.startsWith("--only="));
const only = onlyArg ? new Set(onlyArg.slice("--only=".length).split(",")) : null;
const userAgent =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";

const publicDir = path.join(root, "public/alaia/cuerpo");
const drawingDir = path.join(publicDir, "dibujos");
const signDir = path.join(publicDir, "signos");
const tmpDir = path.join(root, "tmp/alaia-body-media");

const MAX_DRAWING_BYTES = 300_000;
const MAX_SIGN_BYTES = 500_000;

await mkdir(drawingDir, { recursive: true });
await mkdir(signDir, { recursive: true });
await mkdir(tmpDir, { recursive: true });

function run(command, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { stdio: ["ignore", "pipe", "pipe"] });
    let stderr = "";
    child.stderr.on("data", (chunk) => {
      stderr += chunk;
    });
    child.on("error", reject);
    child.on("close", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`${command} exited with ${code}\n${stderr.slice(-2500)}`));
    });
  });
}

async function download(url, destination) {
  const response = await fetch(url, {
    headers: { "User-Agent": userAgent, Accept: "*/*" },
    redirect: "follow",
  });
  if (!response.ok) {
    throw new Error(`Download failed with ${response.status} for ${url}`);
  }
  const buffer = Buffer.from(await response.arrayBuffer());
  if (buffer.length < 1000) {
    throw new Error(`Downloaded file is too small (${buffer.length} bytes) for ${url}`);
  }
  await writeFile(destination, buffer);
}

function isFresh(file) {
  return !force && existsSync(file) && statSync(file).size > 0;
}

function assertSize(file, maxBytes, label) {
  const size = statSync(file).size;
  if (size > maxBytes) {
    throw new Error(
      `${label} is ${(size / 1024).toFixed(0)}KB, above ${(maxBytes / 1024).toFixed(0)}KB`
    );
  }
  return size;
}

const scaleAndPad =
  "scale=720:720:force_original_aspect_ratio=decrease:flags=lanczos,pad=720:720:(ow-iw)/2:(oh-ih)/2:color=white,format=rgb24";

const failures = [];
let processed = 0;
let selected = 0;

for (const part of parts) {
  if (only && !only.has(part.id)) continue;
  selected += 1;

  console.log(`\n▶ ${part.id}`);
  const drawingPath = path.join(root, "public", part.drawing.replace(/^\//, ""));
  const signPath = path.join(root, "public", part.sign.image.replace(/^\//, ""));
  const sourceDrawing = path.join(tmpDir, `${part.id}-source-drawing.png`);
  const sourceSign = path.join(tmpDir, `${part.id}-source-sign.png`);

  try {
    if (!isFresh(drawingPath)) {
      console.log("  dibujo · descargando de Fundación CNSE");
      await download(part.sign.source.drawingUrl, sourceDrawing);
      console.log("  dibujo · normalizando a 720×720");
      await run(ffmpeg, [
        "-y",
        "-i",
        sourceDrawing,
        "-vf",
        scaleAndPad,
        "-frames:v",
        "1",
        "-compression_level",
        "9",
        drawingPath,
      ]);
    } else {
      console.log("  dibujo · existe");
    }

    if (!isFresh(signPath)) {
      console.log("  signo · descargando de Fundación CNSE");
      await download(part.sign.source.downloadUrl, sourceSign);
      console.log("  signo · normalizando a 720×720");
      await run(ffmpeg, [
        "-y",
        "-i",
        sourceSign,
        "-vf",
        scaleAndPad,
        "-frames:v",
        "1",
        "-q:v",
        "3",
        signPath,
      ]);
    } else {
      console.log("  signo · existe");
    }

    await rm(sourceDrawing, { force: true });
    await rm(sourceSign, { force: true });

    const drawingSize = assertSize(drawingPath, MAX_DRAWING_BYTES, "dibujo");
    const signSize = assertSize(signPath, MAX_SIGN_BYTES, "signo");
    console.log(
      `  ✓ ${(drawingSize / 1024).toFixed(0)}KB dibujo · ${(signSize / 1024).toFixed(
        0
      )}KB signo`
    );
    processed += 1;
  } catch (error) {
    failures.push({ id: part.id, message: error.message });
    console.error(`  ✗ ${error.message}`);
  }
}

const credits = parts
  .map(
    (part) =>
      `## ${part.name}\n\n` +
      `- **Dibujo y signo LSE**: [${part.sign.source.provider}](${part.sign.source.page}) — ${part.sign.source.author} (${part.sign.source.license}).\n`
  )
  .join("\n");

await writeFile(
  path.join(publicDir, "CREDITS.md"),
  `# Créditos de Mi cuerpo\n\nLos dibujos y las fotografías de los signos provienen del banco de imágenes y signos de la Fundación CNSE. Conservan su licencia original y los archivos locales están redimensionados a 720×720 con relleno blanco, sin recortar, para que se vean las manos, las flechas y el encuadre completo del signo.\n\n${credits}`,
  "utf8"
);

console.log(`\nMedios procesados: ${processed}/${selected}`);
if (selected === 0) {
  console.error("Ningún id de --only coincide con el catálogo.");
  process.exitCode = 1;
}
if (failures.length > 0) {
  console.error("\nFallos:");
  for (const failure of failures) console.error(`- ${failure.id}: ${failure.message}`);
  process.exitCode = 1;
}