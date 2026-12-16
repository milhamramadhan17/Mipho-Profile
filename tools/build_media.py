"""Bikin ulang semua media website dari file asli Mipho.
Jalankan: python tools/build_media.py   (butuh: pip install imageio-ffmpeg Pillow)
Video dikompres ke 720p H.264 supaya ringan dibuka di browser; file yang sudah ada dilewati.
"""
import os, subprocess, sys, imageio_ffmpeg
from PIL import Image, ImageOps

FF = imageio_ffmpeg.get_ffmpeg_exe()
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P = r"D:\.Zona Creativitas\@Portofolio"
Y = r"D:\.Zona Creativitas\Youtube"
T = r"E:\Tiktok STD"

# (sumber, nama_output, mulai_detik, durasi_detik_atau_None)
VIDEOS = [
    # Film & produksi
    (P + r"\Film Pendek\Tersirat\TRAILER TERSIRAT .mp4", "tersirat-trailer", 0, None),
    (P + r"\Film Pendek\M. Ilham Ramadhan_Wayang Uwuh.mp4", "wayang-uwuh", 150, 75),
    (P + r"\ILM Judi Online\ILM 1 - Judi Online v2 (Mastering).mov", "ilm-judi-online", 0, None),
    (P + r"\Video\COMPANY PROFILE KMM DAERAH YOGYA 1.mov", "compro-kmm", 0, 90),
    (P + r"\Video\Mulungan - Sabar dan keporo ngalah.mp4", "mulungan-sabar", 0, 80),
    (P + r"\Video\Tabayun - Mulungan.mp4", "mulungan-tabayun", 0, 80),
    (P + r"\Video\Mbontot Mulungan.mp4", "mulungan-mbontot", 0, None),
    # Event & after movie
    (P + r"\Video\After Movie - PAT 2023 (CLASYIK).mov", "am-pat-2023", 0, 90),
    (P + r"\Video\AFTER MOVIE PASANGGIRI ASAD SLEMAN.mov", "am-pasanggiri", 0, 90),
    (P + r"\Video\After Movie Srawung Siraja 2023.mov", "am-srawung-siraja", 0, 90),
    (P + r"\Video\FASS 2024.mov", "am-fass-2024", 0, 90),
    (P + r"\Video\After event Great.mp4", "am-great", 0, 90),
    (P + r"\Video\Good.mp4", "good", 0, None),
    (P + r"\Video\Sortir Baju.mov", "sortir-baju", 0, None),
    (P + r"\Video\OBB FInish.mp4", "obb", 0, None),
    (P + r"\Video\Timelapse\TimeLapse mAsjid.mp4", "timelapse-masjid", 0, None),
    (P + r"\Video\Teaser.mov", "teaser-vertikal", 0, None),
    (P + r"\Video\Keakraban Kos Kampung Inggris Pare.mp4", "kampung-inggris", 0, None),
    # Wedding
    (P + r"\Wedding Video\Aviani & Wahyudi - Cinematic Wedding Video (Pati, 1 Febuari 2024) (1 mENIT).mov", "wedding-aviani-wahyudi", 0, None),
    (P + r"\Wedding Video\Teaser Wedding Yani & Tarno.mov", "wedding-yani-tarno", 0, None),
    (P + r"\Wedding Video\Teaser Arum & Imron.mov", "wedding-arum-imron", 0, None),
    # Motion graphic
    (P + r"\Motion Graphic\Overthinking FInal.mp4", "mg-overthinking", 0, None),
    (P + r"\Motion Graphic\Bahaya Merokok.mp4", "mg-merokok", 0, None),
    (P + r"\Motion Graphic\Drugs.mp4", "mg-drugs", 0, None),
    (P + r"\Motion Graphic\Privasi Individu.mp4", "mg-privasi", 0, None),
    (P + r"\Motion Graphic\Penculikan Anak.mp4", "mg-penculikan", 0, None),
    (P + r"\Motion Graphic\Pelecehan seksual_1.mp4", "mg-pelecehan", 0, None),
    (P + r"\Motion Graphic\Cara Menyimpan Kamera.mp4", "mg-kamera", 0, None),
    (P + r"\Motion Graphic\Membuang Sampah Sembarangan - Yusuf.mp4", "mg-sampah", 0, None),
    # TikTok / gaming
    (T + r"\MiphoGame Intro 9x16.mp4", "miphogame-intro", 0, None),
    (T + r"\Ngedit Kali yee\Hasil\Starstone Balik\starstone_balik_final.mp4", "tt-starstone-balik", 0, None),
    (T + r"\Ngedit Kali yee\Hasil\Shadow Gear\shadow_gear_final.mp4", "tt-shadow-gear", 0, None),
    (T + r"\Ngedit Kali yee\Hasil Stop Motion\paket-upgrade-nyasar-gameplay.mp4", "tt-stopmotion", 0, None),
    (Y + r"\Short Video\Upload\Detik-Detik Ketemu Mamoth TEMPUR di ROA.mov", "albion-mamoth", 0, None),
    (Y + r"\Short Video\Upload\Cihuy Moment #1.mov", "albion-cihuy", 0, None),
    (Y + r"\Short Video\Upload\Twin Slayer vs Cursed Staff in Outland BlackZone.mov", "albion-twin-slayer", 0, None),
    (Y + r"\Short Video\Upload\Crystall Frost Boss in DUngeon 8.3.mov", "albion-crystal-boss", 0, None),
    (Y + r"\Short Video\Upload\Spear VS ShadowCaller in Boss Liar.mov", "albion-spear", 0, None),
    (Y + r"\Short Video\Chaos in Road Of Avalone tapi Kocak.mov", "albion-chaos-roa", 0, None),
    (Y + r"\Long Video\Like\Hadiah Undian 7k Like, Congrats for @muhammadMulyadi, druidic 4.4 buat anda.mov", "albion-giveaway-7k", 0, None),
    (Y + r"\Long Video\TIKTOK\POV Perang di ROA PART 3.mov", "albion-pov-roa", 0, 75),
    (T + r"\Produk Digital\Promo_Word_Detector\Promo_Word_Detector_Live_60detik.mp4", "promo-word-detector", 0, None),
]

EXTRA_IMAGES = [
    (T + r"\Produk Digital\Gift_Arena_Live\Gift_Arena_Live\PREVIEW_Gift_Arena.png", "gift-arena"),
    (T + r"\Produk Digital\Gift_Arena_Live\Gift_Arena_Live\PREVIEW_30_Job.png", "gift-arena-job"),
    (T + r"\Produk Digital\Word_Detector_Live\Word_Detector_Live\PREVIEW_5_Style.png", "word-detector"),
    (T + r"\Produk Digital\Dual_Subtitle_Live\Dual_Subtitle_Live\PREVIEW_10_Styles.png", "dual-subtitle"),
    (T + r"\Ngedit Kali yee\Hasil\Shadow Gear\thumbnail_shadow_gear.png", "shadow-gear-thumb"),
]

W = P + r"\Wedding Video"
PHOTOS = [
    (r"D:\.Zona Creativitas\Galeri\Sabila Project\Rama\IHR_0777.JPG", "mipho-1"),
    (r"D:\.Zona Creativitas\Galeri\Sabila Project\Rama\IHR_0779.JPG", "mipho-2"),
    (r"D:\.Zona Creativitas\Galeri\Sabila Project\Rama\IHR_0783.JPG", "mipho-3"),
    (W + r"\Wedding - Cindy & Ridho\Group 15.png", "f-jawa-1"),
    (W + r"\Wedding - Cindy & Ridho\Group 16.png", "f-jawa-2"),
    (W + r"\Wedding - Cindy & Ridho\Group 2.png", "f-jawa-3"),
    (W + r"\Wedding - Cindy & Ridho\Group 5.png", "f-jawa-4"),
    (W + r"\Chosi & Asdi- Photos Edited\@mllham12\Photos Edited - Wedding 4 November (24 of 72) (Watermark).png", "f-bw-frame"),
    (W + r"\Chosi & Asdi- Photos Edited\Upload Mipho\Photos Edited - Wedding 4 November (47 of 72).jpg", "f-henna"),
    (W + r"\Photos Edited -Tian Yola\Tian & Yolla (10 of 23).jpg", "f-makeup"),
    (W + r"\Photos Edited -Tian Yola\Tian & Yolla (11 of 23).jpg", "f-bw-bride"),
    (W + r"\Photos Edited -Tian Yola\Tian & Yolla (13 of 23).jpg", "f-ring"),
    (W + r"\Photos Edited -Tian Yola\Tian & Yolla (16 of 23).jpg", "f-couple-1"),
    (W + r"\Photos Edited -Tian Yola\Tian & Yolla (18 of 23).jpg", "f-couple-2"),
    (W + r"\Photos Edited -Tian Yola\Tian & Yolla (20 of 23).jpg", "f-flower"),
    (W + r"\Photos Edited -Tian Yola\Tian & Yolla (23 of 23).jpg", "f-couple-3"),
    (W + r"\Photos Edited -Tian Yola\Tian & Yolla (6 of 23).jpg", "f-groom"),
    (W + r"\Photos Edited -Tian Yola\Tian & Yolla (9 of 23).jpg", "f-bw-street"),
    (W + r"\Wedding K & S Photos Edited\Beauty Shoot\K & S (45 of 59).jpg", "f-veil"),
    (W + r"\Wedding K & S Photos Edited\Beauty Shoot\K & S (48 of 59).jpg", "f-forest"),
    (W + r"\Wedding K & S Photos Edited\Beauty Shoot\K & S (50 of 59).jpg", "f-bw-pray"),
    (W + r"\Wedding K & S Photos Edited\Akad + Sungkem\K & S (11 of 59).jpg", "f-akad-1"),
    (W + r"\Wedding K & S Photos Edited\Akad + Sungkem\K & S (28 of 59).jpg", "f-akad-2"),
    (W + r"\Wedding K & S Photos Edited\Akad + Sungkem\K & S (6 of 59).jpg", "f-akad-3"),
    (r"D:\.Zona Creativitas\Galeri\Sabila Project\WO\mixx (12).jpg", "f-outdoor"),
    (r"D:\.Zona Creativitas\Galeri\Sabila Project\WO\mixx (18).jpg", "f-group"),
]

PRODUCTS = r"E:\Tiktok STD\Produk Digital\Bahan_Listing"
STARSTONE = r"E:\Tiktok STD\Ngedit Kali yee\Hasil\Starstone"


def run(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True, errors="ignore")
    if r.returncode:
        print("GAGAL:", " ".join(cmd[:6]), r.stderr[-400:])
    return r.returncode == 0


def video(src, name, ss, dur):
    out = os.path.join(ROOT, "media", "video", name + ".mp4")
    poster = os.path.join(ROOT, "media", "poster", name + ".jpg")
    if not os.path.exists(out):
        cmd = [FF, "-y", "-hide_banner", "-loglevel", "error"]
        if ss:
            cmd += ["-ss", str(ss)]
        cmd += ["-i", src]
        if dur:
            cmd += ["-t", str(dur)]
        vf = "scale='if(gt(iw,ih),min(1280,iw),-2)':'if(gt(iw,ih),-2,min(1280,ih))',fps=30"
        if dur:
            vf += f",fade=t=out:st={dur-1.2}:d=1.2"
        cmd += ["-vf", vf, "-c:v", "libx264", "-preset", "medium", "-crf", "29",
                "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "96k", "-ac", "2"]
        if dur:
            cmd += ["-af", f"afade=t=out:st={dur-1.5}:d=1.5"]
        cmd += ["-movflags", "+faststart", out]
        run(cmd)
    if not os.path.exists(poster) and os.path.exists(out):
        run([FF, "-y", "-hide_banner", "-loglevel", "error", "-ss", "4", "-i", out,
             "-frames:v", "1", "-vf", "scale='if(gt(iw,ih),960,-2)':'if(gt(iw,ih),-2,960)'",
             "-q:v", "4", poster])
    print("ok", name)


def photo(src, name, size=1800):
    out = os.path.join(ROOT, "media", "foto", name + ".jpg")
    if os.path.exists(out):
        return
    im = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
    im.thumbnail((size, size), Image.LANCZOS)
    im.save(out, quality=82, optimize=True, progressive=True)


if __name__ == "__main__":
    only = sys.argv[1] if len(sys.argv) > 1 else "all"
    if only in ("all", "foto"):
        for s, n in PHOTOS:
            photo(s, n)
        for s, n in EXTRA_IMAGES:
            photo(s, n, 1400)
        for f in os.listdir(PRODUCTS):
            if f.startswith("COVER_") and f.endswith(".png"):
                n = f[6:-4].lower().replace("_", "-")
                out = os.path.join(ROOT, "media", "produk", n + ".jpg")
                if not os.path.exists(out):
                    im = Image.open(os.path.join(PRODUCTS, f)).convert("RGB")
                    im.thumbnail((720, 720), Image.LANCZOS)
                    im.save(out, quality=82, optimize=True)
        for f in os.listdir(STARSTONE):
            if f.startswith("screenshot_0"):
                out = os.path.join(ROOT, "media", "foto", "starstone-" + f[11:13] + ".jpg")
                if not os.path.exists(out):
                    photo(os.path.join(STARSTONE, f), "starstone-" + f[11:13], 1100)
    if only in ("all", "video"):
        for v in VIDEOS:
            video(*v)
