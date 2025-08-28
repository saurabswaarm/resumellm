javascript_sources(
    name="sources",
    dependencies=[":node_modules"],
)

node_module(
    name="node_modules",
    package_json="package.json",
)

npm_command(
    name="build",
    cmd="build",
    dependencies=[":node_modules"],
)

npm_command(
    name="start",
    cmd="start",
    dependencies=[":node_modules"],
)

npm_command(
    name="test",
    cmd="test",
    dependencies=[":node_modules"],
)
