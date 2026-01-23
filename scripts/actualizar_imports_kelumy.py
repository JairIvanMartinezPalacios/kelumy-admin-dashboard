"""
Actualiza imports y alias después de renombrar `admin/client/src/admin` -> `admin/client/src/kelumy`.

- Reemplaza "@/admin/" por "@/kelumy/" en archivos fuente (js/jsx/ts/tsx) dentro de `admin/client/src/`
- NO toca nada fuera de `admin/client/src/`
"""

from __future__ import annotations

from pathlib import Path


def main() -> None:
    root = Path("admin/client/src")
    exts = {".js", ".jsx", ".ts", ".tsx"}

    if not root.exists():
        raise SystemExit(f"No existe el directorio esperado: {root}")

    archivos = [p for p in root.rglob("*") if p.is_file() and p.suffix in exts]

    con_patron = 0
    modificados = 0

    for p in archivos:
        contenido = p.read_text(encoding="utf-8", errors="ignore")
        if "@/admin/" not in contenido:
            continue

        con_patron += 1
        nuevo = contenido.replace("@/admin/", "@/kelumy/")
        if nuevo != contenido:
            p.write_text(nuevo, encoding="utf-8")
            modificados += 1

    print(f"Archivos analizados: {len(archivos)}")
    print(f"Archivos con '@/admin/': {con_patron}")
    print(f"Archivos modificados: {modificados}")


if __name__ == "__main__":
    main()

