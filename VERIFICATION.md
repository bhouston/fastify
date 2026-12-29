# VerifyScript case study

This branch checks Fastify with the VerifyScript CLI. From the root of this checkout, run

```sh
vsc check --isolated lib/plugin-override.js lib/request.js lib/reply.js
```

The study covers `buildRoutePrefix`, `getLastEntryInMultiHeaderValue`, `isHttp2ResponseClosed`. Read each contract for its input assumptions. Checks apply to these helpers in isolation. They do not establish that every caller satisfies those assumptions.

The study adds JSDoc contracts without changing executable code.
