# VerifyScript case study

```sh
pnpm verify
```

Seven existing functions and thirteen extracted helpers cover routing, error and response status selection, HTTP/2 detection, request IDs, decorator lookup, server and response log formatting and serialization policy. The status range check accepts fractional inputs. Replacing its 200.5 clause with `@ensures implies(result, Number.isInteger(statusCode))` produces a counterexample.

Each proof assumes its declared input types and preconditions. The CLI checks these helpers independently of their callers.

## Checked functions

- `lib/decorate.js#hasKey`
- `lib/error-handler.js#errorStatus`
- `lib/error-status.js#chooseErrorStatus`
- `lib/logger-pino.js#serializers.res`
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
