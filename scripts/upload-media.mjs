// Uploads every video in public/work to a Cloudflare R2 bucket, keeping the same paths,
// so the site can load them from NEXT_PUBLIC_MEDIA_URL instead of the repository.
//
//   npx wrangler login                     (once)
//   R2_BUCKET=portfolio-media npm run media:upload
//
// Then make the bucket public (R2 > bucket > Settings > Public access, or a custom domain),
// set NEXT_PUBLIC_MEDIA_URL to that URL in Vercel, and redeploy.
import { execFileSync } from "node:child_process";
import { readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const bucket = process.env.R2_BUCKET;
if (!bucket) {
  console.error("Set R2_BUCKET to the name of your R2 bucket.");
  process.exit(1);
}

const root = "public";
const files = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path);
    else if (name.endsWith(".mp4")) files.push(path);
  }
})(join(root, "work"));

for (const file of files) {
  const key = relative(root, file).split(sep).join("/");
  console.log(`Uploading ${key}`);
  execFileSync(
    "npx",
    [
      "wrangler", "r2", "object", "put", `${bucket}/${key}`,
      "--file", file,
      "--content-type", "video/mp4",
      "--cache-control", "public, max-age=31536000, immutable",
      "--remote",
    ],
    { stdio: "inherit", shell: process.platform === "win32" },
  );
}
console.log(`Uploaded ${files.length} videos.`);
