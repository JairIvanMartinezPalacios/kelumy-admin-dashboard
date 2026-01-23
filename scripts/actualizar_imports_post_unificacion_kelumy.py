"""
Después de unificar Kelumy dentro de `admin/client/src/` (por tipo),
reemplaza los imports antiguos basados en `@/kelumy/...` por los alias estándar:

  - @/kelumy/pages/kelumy/*      -> @/pages/kelumy/*
  - @/kelumy/components/kelumy/* -> @/components/kelumy/*
  - @/kelumy/modules/kelumy/*    -> @/modules/kelumy/*
  - @/kelumy/css/kelumy/*        -> @/css/kelumy/*

Solo toca archivos dentro de `admin/client/src/`.
"""

from __future__ import annotations

from pathlib import Path


REEMPLAZOS = [
    ("@/kelumy/pages/kelumy/", "@/pages/kelumy/"),
    ("@/kelumy/components/kelumy/", "@/components/kelumy/"),
    ("@/kelumy/modules/kelumy/", "@/modules/kelumy/"),
    ("@/kelumy/css/kelumy/", "@/css/kelumy/"),
    ("@/kelumy/pages/kelumy", "@/pages/kelumy"),
    ("@/kelumy/components/kelumy", "@/components/kelumy"),
    ("@/kelumy/modules/kelumy", "@/modules/kelumy"),
    ("@/kelumy/css/kelumy", "@/css/kelumy"),
]


def main() -> None:
    root = Path("admin/client/src")
    exts = {".js", ".jsx", ".ts", ".tsx"}

    archivos = [p for p in root.rglob("*") if p.is_file() and p.suffix in exts]
    modificados = 0
    con_cambios = 0

    for p in archivos:
        s = p.read_text(encoding="utf-8", errors="ignore")
        original = s
        for a, b in REEMPLAZOS:
            s = s.replace(a, b)
        if s != original:
            con_cambios += 1
            p.write_text(s, encoding="utf-8")
            modificados += 1

    print(f"Archivos analizados: {len(archivos)}")
    print(f"Archivos con cambios: {con_cambios}")
    print(f"Archivos escritos: {modificados}")


if __name__ == "__main__":
    main()

