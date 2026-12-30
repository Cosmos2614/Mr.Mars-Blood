"""Terminal local del curso. Python 3, sin dependencias externas."""
import argparse
from pathlib import Path
import shutil
import subprocess
import sys


COMMANDS = {"check", "test", "run", "build", "--version"}


def main():
    parser = argparse.ArgumentParser(description="Terminal local de Mr.Mars Blood")
    parser.add_argument("proyecto", nargs="?", default=".", help="Directorio del proyecto Blood")
    args = parser.parse_args()
    project = Path(args.proyecto).expanduser().resolve()
    if not (project / "package.blood").is_file() and not (project / "workspace.blood").is_file():
        parser.error(f"No hay package.blood ni workspace.blood en {project}")
    compiler = shutil.which("blood")
    if compiler is None:
        parser.error("No se encontró blood en PATH. Instala el compilador oficial primero.")

    print(f"Mr.Mars Blood · {project}")
    print("Comandos: check, test, run, build, --version, salir")
    while True:
        try:
            choice = input("blood> ").strip()
        except (EOFError, KeyboardInterrupt):
            print()
            return
        choice = choice.removeprefix("blood ").strip()
        if choice in {"salir", "exit", "quit"}:
            return
        if not choice:
            continue
        if choice not in COMMANDS:
            print("Comandos: check, test, run, build, --version, salir")
            continue
        try:
            result = subprocess.run([compiler, choice], cwd=project, check=False)
        except KeyboardInterrupt:
            print("\nComando interrumpido.", file=sys.stderr)
        except OSError as error:
            print(f"No se pudo iniciar Blood: {error}", file=sys.stderr)
        else:
            if result.returncode:
                print(f"Blood terminó con código {result.returncode}.", file=sys.stderr)


if __name__ == "__main__":
    main()
