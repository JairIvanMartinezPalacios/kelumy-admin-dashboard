"""
Unifica Kelumy dentro de `admin/client/src/` (por tipo de archivo), eliminando la carpeta extra `src/kelumy/`.

Origen (actual):
  - admin/client/src/kelumy/pages/kelumy/*
  - admin/client/src/kelumy/components/kelumy/*
  - admin/client/src/kelumy/modules/kelumy/*
  - admin/client/src/kelumy/css/kelumy/*

Destino (deseado):
  - admin/client/src/pages/kelumy/*
  - admin/client/src/components/kelumy/*
  - admin/client/src/modules/kelumy/*
  - admin/client/src/css/kelumy/*

Reglas de conflictos:
  - Si el archivo destino NO existe: se mueve.
  - Si existe y es idéntico: se elimina el origen.
  - Si existe y ES DIFERENTE: el origen se mueve a `admin/client/src/__conflictos_kelumy__/...`
    para revisión manual (no se sobreescribe nada).
"""

from __future__ import annotations

import hashlib
import shutil
from dataclasses import dataclass
from pathlib import Path


@dataclass(frozen=True)
class Movimiento:
    origen: Path
    destino: Path


def sha256(p: Path) -> str:
    h = hashlib.sha256()
    with p.open("rb") as f:
        for chunk in iter(lambda: f.read(1024 * 1024), b""):
            h.update(chunk)
    return h.hexdigest()


def asegurar_dir(p: Path) -> None:
    p.mkdir(parents=True, exist_ok=True)


def mover_archivo_seguro(origen: Path, destino: Path, conflictos_root: Path) -> str:
    asegurar_dir(destino.parent)

    if not destino.exists():
        shutil.move(str(origen), str(destino))
        return "movido"

    # Existe: comparar contenido
    try:
        if origen.stat().st_size == destino.stat().st_size and sha256(origen) == sha256(destino):
            origen.unlink()
            return "origen_eliminado_identico"
    except Exception:
        # Si algo falla al comparar, no arriesgar
        pass

    # Conflicto: mover a carpeta de conflictos conservando estructura destino
    relativo = destino.relative_to(destino.anchor) if destino.is_absolute() else destino
    # Mejor: espejo respecto a admin/client/src
    try:
        relativo2 = destino.relative_to(Path("admin/client/src"))
    except Exception:
        relativo2 = destino.name

    conflicto_dest = conflictos_root / str(relativo2)
    asegurar_dir(conflicto_dest.parent)
    if conflicto_dest.exists():
        # evitar colisión
        conflicto_dest = conflicto_dest.with_name(conflicto_dest.stem + "__2" + conflicto_dest.suffix)
    shutil.move(str(origen), str(conflicto_dest))
    return f"conflicto->{conflicto_dest.as_posix()}"


def recolectar_movimientos(root_src: Path) -> list[Movimiento]:
    base = root_src / "kelumy"

    m: list[Movimiento] = []
    pares = [
        (base / "pages" / "kelumy", root_src / "pages" / "kelumy"),
        (base / "components" / "kelumy", root_src / "components" / "kelumy"),
        (base / "modules" / "kelumy", root_src / "modules" / "kelumy"),
        (base / "css" / "kelumy", root_src / "css" / "kelumy"),
    ]

    for origen_dir, destino_dir in pares:
        if not origen_dir.exists():
            continue
        for p in origen_dir.rglob("*"):
            if p.is_file():
                rel = p.relative_to(origen_dir)
                m.append(Movimiento(origen=p, destino=destino_dir / rel))

    return m


def limpiar_vacias(dir_path: Path) -> None:
    if not dir_path.exists():
        return
    # borrar directorios vacíos desde abajo hacia arriba
    for p in sorted([d for d in dir_path.rglob("*") if d.is_dir()], key=lambda x: len(str(x)), reverse=True):
        try:
            next(p.iterdir())
        except StopIteration:
            p.rmdir()
    # intentar borrar raíz
    try:
        next(dir_path.iterdir())
    except StopIteration:
        dir_path.rmdir()


def main() -> None:
    root_src = Path("admin/client/src")
    if not root_src.exists():
        raise SystemExit(f"No existe: {root_src}")

    conflictos_root = root_src / "__conflictos_kelumy__"
    asegurar_dir(conflictos_root)

    movimientos = recolectar_movimientos(root_src)
    movidos = 0
    identicos = 0
    conflictos = 0

    for mov in movimientos:
        res = mover_archivo_seguro(mov.origen, mov.destino, conflictos_root)
        if res == "movido":
            movidos += 1
        elif res == "origen_eliminado_identico":
            identicos += 1
        else:
            conflictos += 1

    # limpiar carpeta src/kelumy si quedó vacía
    limpiar_vacias(root_src / "kelumy")
    # si no hubo conflictos, borrar carpeta de conflictos si quedó vacía
    limpiar_vacias(conflictos_root)

    print("=== Unificación Kelumy -> src/ (por tipo) ===")
    print(f"Archivos procesados: {len(movimientos)}")
    print(f"Movidos: {movidos}")
    print(f"Eliminados por idénticos: {identicos}")
    print(f"Conflictos: {conflictos}")
    if (root_src / "__conflictos_kelumy__").exists():
        print("Conflictos guardados en: admin/client/src/__conflictos_kelumy__/")


if __name__ == "__main__":
    main()

