.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1417 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1417 demo
grafico:
	./bin/ara1417 grafico > assets/grafico.svg
serve:
	./bin/ara1417 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1417 grafico > /tmp/ara1417-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1417-grafico-check.svg
	./bin/ara1417 demo > /dev/null
	./bin/ara1417 forecast exemplo/noite.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
