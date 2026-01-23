#!/usr/bin/env python3
"""
Actualizar imports para usar @/admin/* en lugar de @/pages/kelumy, @/modules/kelumy, etc.
"""

from pathlib import Path
import re

root = Path('admin/client/src')
exts = {'.js', '.jsx', '.ts', '.tsx'}

# Mapeo de reemplazos
reemplazos = [
    (r'@/pages/kelumy/', r'@/admin/pages/kelumy/'),
    (r'@/modules/kelumy/', r'@/admin/modules/kelumy/'),
    (r'@/components/kelumy/', r'@/admin/components/kelumy/'),
    (r'@/css/kelumy/', r'@/admin/css/kelumy/'),
]

archivos = [p for p in root.rglob('*') if p.suffix in exts]
cambios = 0

for archivo in archivos:
    try:
        contenido = archivo.read_text(encoding='utf-8')
        original = contenido
        
        for patron, reemplazo in reemplazos:
            contenido = re.sub(patron, reemplazo, contenido)
        
        if contenido != original:
            archivo.write_text(contenido, encoding='utf-8')
            cambios += 1
            print(f"Actualizado: {archivo.relative_to(root)}")
    except Exception as e:
        print(f"Error en {archivo}: {e}")

print(f"\nArchivos actualizados: {cambios}")
