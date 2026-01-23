#!/usr/bin/env python3
"""
Script para reorganizar la estructura a src/admin/ según especificación:
- src/admin/components/kelumy/ y mqerk/
- src/admin/modules/kelumy/ y mqerk/
- src/admin/pages/kelumy/ y mqerk/
- src/admin/css/kelumy/ y mqerk/
"""

from pathlib import Path
import shutil

# Ruta base
root = Path('admin/client/src')
admin_dir = root / 'admin'

# Crear estructura admin/
for tipo in ['components', 'modules', 'pages', 'css']:
    for proyecto in ['kelumy', 'mqerk']:
        (admin_dir / tipo / proyecto).mkdir(parents=True, exist_ok=True)

# 1. Mover módulos: src/modules/kelumy/ -> src/admin/modules/kelumy/
if (root / 'modules' / 'kelumy').exists():
    origen = root / 'modules' / 'kelumy'
    destino = admin_dir / 'modules' / 'kelumy'
    print(f"Moviendo módulos: {origen} -> {destino}")
    for item in origen.iterdir():
        if item.is_file():
            shutil.copy2(str(item), str(destino / item.name))
        elif item.is_dir():
            shutil.copytree(str(item), str(destino / item.name), dirs_exist_ok=True)
    print(f"  OK - Modulos movidos: {len(list(origen.rglob('*')))} archivos")

# 2. Mover páginas admin: src/pages/kelumy/ -> src/admin/pages/kelumy/
if (root / 'pages' / 'kelumy').exists():
    origen = root / 'pages' / 'kelumy'
    destino = admin_dir / 'pages' / 'kelumy'
    print(f"Moviendo páginas admin: {origen} -> {destino}")
    for item in origen.iterdir():
        if item.is_file():
            shutil.copy2(str(item), str(destino / item.name))
        elif item.is_dir():
            shutil.copytree(str(item), str(destino / item.name), dirs_exist_ok=True)
    print(f"  OK - Paginas movidas: {len(list(origen.rglob('*')))} archivos")

# 3. Mover CSS: src/css/kelumy/ -> src/admin/css/kelumy/
if (root / 'css' / 'kelumy').exists():
    origen = root / 'css' / 'kelumy'
    destino = admin_dir / 'css' / 'kelumy'
    print(f"Moviendo CSS: {origen} -> {destino}")
    for item in origen.iterdir():
        if item.is_file():
            shutil.copy2(str(item), str(destino / item.name))
        elif item.is_dir():
            shutil.copytree(str(item), str(destino / item.name), dirs_exist_ok=True)
    print(f"  OK - CSS movido: {len(list(origen.rglob('*')))} archivos")

# 4. Mover componentes admin de src/components/kelumy/ a src/admin/components/kelumy/
# Componentes que son específicos de admin (no compartidos)
componentes_admin = [
    'admin', 'charts', 'common', 'forms', 'shared', 'user', 
    'Dashboard.jsx', 'AppTest.jsx', 'AuthGuard.jsx', 
    'ModelosNegocioDemo.jsx', 'PruebasMockups.jsx', 'UnifiedLogin.jsx'
]

if (root / 'components' / 'kelumy').exists():
    origen = root / 'components' / 'kelumy'
    destino = admin_dir / 'components' / 'kelumy'
    print(f"Moviendo componentes admin: {origen} -> {destino}")
    
    for item in origen.iterdir():
        nombre = item.name
        if nombre in componentes_admin or nombre.endswith(('.jsx', '.js', '.ts', '.tsx')):
            if item.is_file():
                shutil.copy2(str(item), str(destino / item.name))
            elif item.is_dir():
                shutil.copytree(str(item), str(destino / item.name), dirs_exist_ok=True)
    print(f"  OK - Componentes admin movidos")

# 5. Mover módulos que están en components/kelumy/modules/ a admin/modules/kelumy/
if (root / 'components' / 'kelumy' / 'modules').exists():
    origen = root / 'components' / 'kelumy' / 'modules'
    destino = admin_dir / 'modules' / 'kelumy'
    print(f"Moviendo módulos de components: {origen} -> {destino}")
    for item in origen.iterdir():
        if item.is_dir():
            shutil.copytree(str(item), str(destino / item.name), dirs_exist_ok=True)
    print(f"  OK - Modulos de components movidos")

print("\n=== Reorganización completada ===")
print(f"Estructura creada en: {admin_dir}")
print("\nPróximos pasos:")
print("1. Actualizar imports en código")
print("2. Actualizar alias en vite.config.js")
print("3. Eliminar carpetas vacías/duplicadas")
