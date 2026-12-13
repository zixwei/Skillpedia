"""Download the two study frames from their publisher and verify the original bytes."""
from __future__ import annotations

import argparse
import hashlib
import os
from pathlib import Path
import sys
from tempfile import NamedTemporaryFile
from urllib.request import Request, urlopen

BASE = "https://assets.awwwards.com/awards/gallery/2019/03/"
FRAMES = (
    ("Nomadic-Tribe-Flower.jpg", "image02.jpg", "9d6c268dd2bc31801a1f189a1cf47d7ae478d0dc1af2b0d8273e431bb40c9533"),
    ("Nomadic-Tribe-Island.jpg", "image03b.jpg", "6bfab58b6dee037df9ef955877976870c1fb9dab13317d5d6c30b1563980b5ac"),
)


def install_frame(directory: Path, name: str, filename: str, expected: str) -> None:
    target = directory / name
    if target.exists():
        if hashlib.sha256(target.read_bytes()).hexdigest() != expected:
            raise ValueError(f"Existing {target} has different contents. Choose another --directory to keep both.")
        print(f"Verified existing {name}")
        return
    request = Request(BASE + filename, headers={"User-Agent": "Mozilla/5.0 (Ink and Motion source study)"})
    with urlopen(request, timeout=20) as response:
        data = response.read(2_000_001)
    if hashlib.sha256(data).hexdigest() != expected:
        raise ValueError(f"Source bytes changed for {filename}. Recheck the publisher's original.")
    with NamedTemporaryFile(dir=directory, delete=False) as temporary:
        staging = Path(temporary.name)
        try:
            temporary.write(data)
            temporary.close()
            # A concurrent install may have created the destination in the meantime.
            try:
                os.link(staging, target)
            except FileExistsError:
                if hashlib.sha256(target.read_bytes()).hexdigest() != expected:
                    raise ValueError(f"Conflicting file at {target}. Choose another --directory.")
        finally:
            staging.unlink(missing_ok=True)
    print(f"Verified and saved {name}")


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--directory", type=Path, default=Path(__file__).resolve().parents[1] / "assets" / "source-frames")
    options = parser.parse_args()
    try:
        options.directory.mkdir(parents=True, exist_ok=True)
        for frame in FRAMES:
            install_frame(options.directory, *frame)
    except (OSError, ValueError) as error:
        print(error, file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
