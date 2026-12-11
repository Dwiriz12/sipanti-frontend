from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent

DAFTAR = [
    ('public/images/logo-panti.png', 'public/images/logo-panti.webp', 256, 85, 'RGBA'),
    ('public/images/foto-anak-asuh.jpeg', 'public/images/foto-anak-asuh.webp', 1200, 80, 'RGB'),
    ('public/images/anak/andi-prasetyo.png', 'public/images/anak/andi-prasetyo.webp', 400, 80, 'RGB'),
    ('public/images/anak/dina-april.png', 'public/images/anak/dina-april.webp', 400, 80, 'RGB'),
    ('public/images/anak/farendra-alfiansyah.png', 'public/images/anak/farendra-alfiansyah.webp', 400, 80, 'RGB'),
]


def ukuran_kb(path):
    return path.stat().st_size / 1024


def main():
    for sumber, tujuan, maks, kualitas, mode in DAFTAR:
        asal = ROOT / sumber
        hasil = ROOT / tujuan

        if not asal.exists():
            print(f'LEWATI  {sumber} (tidak ditemukan)')
            continue

        gambar = Image.open(asal).convert(mode)
        gambar.thumbnail((maks, maks), Image.LANCZOS)
        hasil.parent.mkdir(parents=True, exist_ok=True)
        gambar.save(hasil, 'WEBP', quality=kualitas)

        print(
            f'{sumber} -> {tujuan} | '
            f'{ukuran_kb(asal):8.1f} KB -> {ukuran_kb(hasil):7.1f} KB'
        )


if __name__ == '__main__':
    main()
