# open-source-toolkit

Open-source starter toolkit focused on clean documentation, responsive issue triage, and steady iterative releases.

## Goals

- Lower barriers to entry for new contributors.
- Keep setup and usage docs clear and up to date.
- Ship small, reliable improvements over time.

## Usage

Requires Node.js 20 or newer. There are no dependencies to install.

The triage helper suggests a label (`bug`, `documentation`, `enhancement`, `question` or `needs-triage`) from an issue title, using simple keyword rules.

```sh
node bin/triage.js "App crashes on start"
# bug
```

Run the tests:

```sh
npm test
```

## Contributing

Contributions are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

Released under the [MIT License](LICENSE).
