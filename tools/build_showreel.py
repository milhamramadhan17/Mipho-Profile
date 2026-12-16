"""Rakit showreel 45 detik dari video web yang sudah dikompres (jalankan setelah build_media.py)."""
import os, subprocess, imageio_ffmpeg
FF = imageio_ffmpeg.get_ffmpeg_exe()
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
V = lambda n: os.path.join(ROOT, "media", "video", n + ".mp4")

CLIPS = [  # (video, detik mulai) masing-masing 3 detik
    ("tersirat-trailer", 10), ("am-srawung-siraja", 20), ("wedding-aviani-wahyudi", 15),
    ("mg-overthinking", 12), ("am-fass-2024", 30), ("wedding-yani-tarno", 25),
    ("am-pat-2023", 40), ("wayang-uwuh", 30), ("compro-kmm", 20), ("mg-drugs", 10),
    ("am-pasanggiri", 25), ("wedding-arum-imron", 30), ("mulungan-sabar", 30),
    ("ilm-judi-online", 20), ("timelapse-masjid", 4),
]
MUSIC = ("wedding-aviani-wahyudi", 0)
L = 3
total = L * len(CLIPS)

args = [FF, "-y", "-hide_banner", "-loglevel", "error"]
for n, s in CLIPS:
    args += ["-ss", str(s), "-t", str(L), "-i", V(n)]
args += ["-ss", str(MUSIC[1]), "-t", str(total), "-i", V(MUSIC[0])]
parts = "".join(f"[{i}:v]scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720,setsar=1,fps=30,format=yuv420p[v{i}];" for i in range(len(CLIPS)))
cat = "".join(f"[v{i}]" for i in range(len(CLIPS))) + f"concat=n={len(CLIPS)}:v=1:a=0,fade=t=in:d=0.6,fade=t=out:st={total-1.2}:d=1.2[v]"
aud = f";[{len(CLIPS)}:a]afade=t=in:d=0.5,afade=t=out:st={total-2}:d=2[a]"
out = V("showreel")
subprocess.run(args + ["-filter_complex", parts + cat + aud, "-map", "[v]", "-map", "[a]",
                       "-c:v", "libx264", "-crf", "26", "-preset", "medium", "-c:a", "aac", "-b:a", "128k",
                       "-movflags", "+faststart", out], check=True)
# versi latar hero: tanpa suara, lebih kecil
subprocess.run([FF, "-y", "-hide_banner", "-loglevel", "error", "-i", out, "-an", "-vf", "scale=960:-2",
                "-c:v", "libx264", "-crf", "31", "-preset", "medium", "-movflags", "+faststart", V("showreel-bg")], check=True)
subprocess.run([FF, "-y", "-hide_banner", "-loglevel", "error", "-ss", "4", "-i", out, "-frames:v", "1",
                "-vf", "scale=960:-2", "-q:v", "4", os.path.join(ROOT, "media", "poster", "showreel.jpg")], check=True)
print("showreel ok")
