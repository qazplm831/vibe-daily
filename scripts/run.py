"""Bootstrap a private render cache. Run from any working directory."""
from pathlib import Path
import argparse
import os
import shutil
import subprocess
import sys

HERE = Path(__file__).resolve().parent
CACHE = Path.home() / ".cache" / "vibe-daily" / "v1"


def runtime():
    CACHE.mkdir(parents=True, exist_ok=True)
    npm, node = shutil.which("npm.cmd" if os.name == "nt" else "npm"), shutil.which("node")
    if not node or not npm:
        raise SystemExit("Node.js 20+ and npm required")
    if int(subprocess.check_output([node, "-p", "process.versions.node.split('.')[0]"])) < 20:
        raise SystemExit("Node.js 20+ required")
    if not (CACHE / "node_modules/@napi-rs/canvas/index.js").exists():
        for name in ["package.json", "package-lock.json"]:
            shutil.copyfile(HERE / name, CACHE / name)
        subprocess.run([npm, "ci", "--ignore-scripts", "--no-fund", "--no-audit"], cwd=CACHE, check=True)
    check = "const f=require('@napi-rs/canvas').GlobalFonts; console.log('Noto Serif SC:',f.has('Noto Serif SC'))"
    subprocess.run([node, "-e", check], cwd=CACHE, check=True)
    ff = os.getenv("VIBE_FFMPEG") or shutil.which("ffmpeg")
    if not ff:
        vendor = CACHE / "vendor"
        if not (vendor / "imageio_ffmpeg/__init__.py").is_file():
            subprocess.run([sys.executable, "-m", "pip", "install", "--only-binary=:all:",
                            "--target", str(vendor), "imageio-ffmpeg==0.8.2"], check=True)
        sys.path.insert(0, str(vendor))
        import imageio_ffmpeg
        ff = imageio_ffmpeg.get_ffmpeg_exe()
    subprocess.run([ff, "-version"], stdout=subprocess.DEVNULL, check=True)
    return node, ff


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("action", choices=["check", "preview", "render"])
    p.add_argument("episode", type=Path, nargs="?")
    p.add_argument("output", type=Path, nargs="?")
    p.add_argument("--format", choices=["v", "h", "both"], default="both")
    args = p.parse_args()
    if args.action != "check" and not (args.episode and args.episode.is_file() and args.output):
        p.error("Specify an episode.cjs and an output folder")
    node, ff = runtime()
    if args.action == "check":
        print("Ready", CACHE, ff)
    else:
        args.output.mkdir(parents=True, exist_ok=True)
        for fmt in ("vh" if args.format == "both" else args.format):
            subprocess.run([node, str(HERE / "engine.cjs"), fmt, args.action, str(args.episode.resolve()),
                            str(args.output.resolve()), str(CACHE), ff], check=True)

