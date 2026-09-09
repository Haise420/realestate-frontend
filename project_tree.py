from pathlib import Path


IGNORE = {
    "node_modules",
    ".git",
    "dist",
    "__pycache__",
    ".venv",
}


def generate_tree(folder, prefix=""):
    path = Path(folder)

    entries = [
        item for item in sorted(
            path.iterdir(),
            key=lambda x: (x.is_file(), x.name.lower())
        )
        if item.name not in IGNORE
    ]

    result = []

    for index, item in enumerate(entries):
        is_last = index == len(entries) - 1

        connector = "└── " if is_last else "├── "

        result.append(
            prefix + connector + item.name
        )

        if item.is_dir():
            extension = "    " if is_last else "│   "

            result.extend(
                generate_tree(
                    item,
                    prefix + extension
                )
            )

    return result


folder = "src"

tree = generate_tree(folder)

print("\n".join(tree))