.PHONY: venv

venv:
	python -m venv .venv

run:
	uvicorn index:app --reload --port 4300
