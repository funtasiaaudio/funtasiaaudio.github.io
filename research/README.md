# Research Lab maintenance

The validation dataset is a snapshot of `guides/en/validation-records.html`, not raw test logs. Update the JSON and CSV together after reviewing the release evidence; preserve unknown outcomes and dates. Run `node scripts/check-research-lab.mjs` from the repository root. Future measured results should include raw data, build identification, environment, input, settings, method and acceptance criteria. Do not label reference calculations or specifications as measured output.
