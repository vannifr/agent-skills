verify: lint unit e2e

lint:
	npx eslint .

unit:
	npm test

e2e:
	npx playwright test

push: verify
	timeout 595 ./scripts/scan.sh
	git push
