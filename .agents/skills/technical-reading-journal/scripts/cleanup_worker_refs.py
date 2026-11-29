"""Delete a worker's exact temporary Git refs after publication."""

import argparse
import re
import subprocess
from pathlib import Path


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("worker_id")
    parser.add_argument("ref_oid_pairs", nargs="+", metavar="REF_OR_OID")
    args = parser.parse_args()

    if not re.fullmatch(r"[a-z0-9][a-z0-9-]{0,79}", args.worker_id):
        parser.error("invalid worker ID")

    pairs = args.ref_oid_pairs
    if len(pairs) % 2:
        parser.error("supply a recorded OID for each exact ref")

    repo = Path(__file__).resolve().parents[4]
    git = ["/usr/bin/git", "-C", str(repo), "-c", "core.hooksPath=/dev/null"]
    environment = {"PATH": "/usr/bin:/bin", "GIT_CONFIG_NOSYSTEM": "1",
                   "GIT_CONFIG_GLOBAL": "/dev/null"}
    object_format = subprocess.check_output(
        git + ["rev-parse", "--show-object-format"], text=True, env=environment
    ).strip()
    widths = {"sha1": 40, "sha256": 64}
    if object_format not in widths:
        parser.error("unsupported Git object format")

    prefix = f"refs/journal-workers/{args.worker_id}/"
    updates = {}
    for ref, oid in zip(pairs[::2], pairs[1::2]):
        if not ref.startswith(prefix) or not re.fullmatch(
            r"[a-z0-9][a-z0-9-]{0,79}", ref[len(prefix):]
        ):
            parser.error("each ref must be directly inside this worker namespace")
        if not re.fullmatch(r"[0-9a-f]{" + str(widths[object_format]) + "}", oid):
            parser.error("each expected OID must be a full lowercase Git object ID")
        if ref in updates or int(oid, 16) == 0:
            parser.error("duplicate ref or zero OID")
        updates[ref] = oid

    commands = "".join(f"delete {ref} {oid}\n" for ref, oid in updates.items())
    subprocess.run(
        git + ["update-ref", "--no-deref", "--stdin"],
        input=commands, text=True, env=environment, check=True,
    )


if __name__ == "__main__":
    main()
