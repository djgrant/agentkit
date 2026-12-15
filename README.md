# agentkit

Personal coding harness config and skills directory + CLI to keep them in sync.

## CLI

The CLI is exposed through [`pok`](https://github.com/djgrant/pok):

```bash
pok view                   # show mcp servers and missing secrets
pok drift                  # compare this repo with live harness config
pok sync                   # interactively reconcile live config with this repo
pok skills add {skill}     # install skills into vendor/ (gitignored)
pok skills list            # list authored and vendored skills
pok skills remove {skill}  # delete a vendored skill and its harness links
pok mcp list               # show declared servers and which are in the current project
pok mcp add {server}       # add a declared MCP server to the current project
pok mcp remove {server}    # remove it from the current project
```

## License

[MIT](LICENSE)
