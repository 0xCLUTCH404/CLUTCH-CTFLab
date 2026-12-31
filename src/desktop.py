"""Windows desktop wrapper for the existing offline web experience."""
from pathlib import Path
import sys
import tempfile
import shutil

ASSETS = ["desktop.html","desktop-theme.css","bundle.js"]


def main():
    import webview
    source = Path(getattr(sys, "_MEIPASS", Path(__file__).resolve().parents[1]))
    # Serve only the explicit application assets, never the project directory.
    with tempfile.TemporaryDirectory(prefix="clutch-desktop-") as directory:
        target = Path(directory)
        for name in ASSETS:
            shutil.copyfile(source / name, target / name)
        webview.create_window("CLUTCH-CTFLab", str(target / "desktop.html"), width=1100, height=800,
                              min_size=(760, 600), background_color="#09090b")
        webview.start(gui="edgechromium", private_mode=True)


if __name__ == "__main__":
    main()
