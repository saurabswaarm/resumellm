.PHONY: setup install-deps run-backend run-frontend test clean

# Setup the development environment
setup: install-deps

# Install all dependencies
install-deps:
	./setup_venv.sh

# Run backend service
run-backend:
	cd backend/src && uv run python app.py

# Run frontend development server
run-frontend:
	cd frontend/src && npm start

# Run tests for all modules
test:
	uv run pytest brain/tests
	uv run pytest backend/tests

# Clean up build artifacts
clean:
	find . -type d -name __pycache__ -exec rm -rf {} +
	find . -type f -name "*.pyc" -delete
	rm -rf .pytest_cache
	rm -rf frontend/src/node_modules
	rm -rf frontend/src/build
	rm -rf dist

# Help command
help:
	@echo "Available targets:"
	@echo "  setup          - Set up the development environment (UV-only)"
	@echo "  install-deps   - Install all dependencies with UV"
	@echo "  run-backend    - Run the backend service"
	@echo "  run-frontend   - Run the frontend development server"
	@echo "  test           - Run tests for all modules with UV"
	@echo "  clean          - Clean up build artifacts"
