python_sources(
    name="lib",
    dependencies=[
        "//3rdparty/python:fastapi",
        "//3rdparty/python:uvicorn",
    ],
)

python_distribution(
    name="dist",
    dependencies=[
        ":lib",
    ],
    provides=setup_py(
        name="resume-backend",
        version="0.1.0",
        description="Resume Backend API Service",
        requires=["fastapi", "uvicorn"],
    ),
)

pex_binary(
    name="app",
    entry_point="app:start",
    dependencies=[
        ":lib",
        "//3rdparty/python:fastapi",
        "//3rdparty/python:uvicorn",
    ],
)
