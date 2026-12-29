# VerifyScript case study

From the root of this checkout, run the VerifyScript CLI.

```sh
vsc check --isolated --safe-integer lib/plugin-override.js lib/request.js lib/reply.js lib/server.js lib/route.js lib/schemas.js lib/error-handler.js lib/error-status.js lib/req-id-gen-factory.js
```

Five existing helpers and thirteen extracted helpers cover routing, error and response status selection, HTTP/2 detection, request IDs, server log formatting and serialization policy. The status range check accepts fractional inputs. Replacing its 200.5 clause with `@ensures implies(result, Number.isInteger(statusCode))` produces a counterexample.

Each proof assumes its declared input types and preconditions. The CLI checks these helpers independently of their callers.

## Checked functions

- `lib/error-handler.js#errorStatus`
- `lib/error-status.js#chooseErrorStatus`
- `lib/plugin-override.js#buildRoutePrefix`
- `lib/reply.js#allowsZeroLength`
- `lib/reply.js#disallowsBody`
- `lib/reply.js#inReplyRange`
- `lib/reply.js#isHttp2Reply`
- `lib/reply.js#isHttp2ResponseClosed`
- `lib/req-id-gen-factory.js#advanceRequestId`
- `lib/request.js#getLastEntryInMultiHeaderValue`
- `lib/request.js#hostnameFromHost`
- `lib/route.js#invalidBodyLimit`
- `lib/route.js#invalidHandlerTimeout`
- `lib/route.js#needsSlashRoute`
- `lib/schemas.js#invalidMediaWildcard`
- `lib/schemas.js#requiresSerializer`
- `lib/server.js#defaultResolveServerListeningText`
- `lib/server.js#listeningUrl`
