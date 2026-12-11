# /// script
# dependencies = ["rich"]
# ///
from rich.console import Console
from rich.table import Table

table = Table(title="Installed by GitHub Actions on Nx Cloud CI")
table.add_column("Tool")
table.add_column("Action")
for tool, action in [
    ("node", "actions/setup-node"),
    ("python", "actions/setup-python"),
    ("uv", "astral-sh/setup-uv"),
    ("go", "actions/setup-go"),
    ("bun", "oven-sh/setup-bun"),
    ("terraform", "hashicorp/setup-terraform"),
    ("helm", "azure/setup-helm"),
]:
    table.add_row(tool, action)
Console(force_terminal=True, width=80).print(table)
