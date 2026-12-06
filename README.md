# envguard-lite

A small Node.js CLI to compare required keys in a template such as `.env.example` with a local `.env` file. It never prints or compares values; diagnostics contain key names only.

## Requirements
Node.js 18 or later.

## Usage

```sh
npm test
node src/cli.js .env.example .env
```

The command returns `0` if all required keys exist, `1` if keys are missing, and `2` for usage or file errors. Extra keys are reported but do not fail the check.

## Security notes
This tool does not read process environment variables, validate secret strength, or protect files from other programs. Keep `.env` out of version control and never paste secret values into issue reports.

## Contributing
Pull requests are welcome. Please include tests and keep output free of environment values.

## License
MIT.
