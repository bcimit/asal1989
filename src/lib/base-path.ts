// Static assets under /public don't get the GitHub Pages basePath prefix
// automatically when images.unoptimized is set, so every reference to a public
// image is wrapped in this helper. On Vercel (no basePath) it's a no-op.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function withBasePath(path: string) {
  return `${basePath}${path}`;
}
