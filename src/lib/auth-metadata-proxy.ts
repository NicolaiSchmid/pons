/**
 * Serves a discovery document that better-auth answers under `/api/auth`
 * at the `/.well-known` paths MCP clients look up.
 *
 * The issuer is the bare origin (`https://pons.chat`), so RFC 8414 and the
 * MCP SDK fetch `/.well-known/oauth-authorization-server` at the root.
 * better-auth only serves `/api/auth/.well-known/...`, and without the root
 * document clients cannot find the registration endpoint and dynamic client
 * registration fails.
 */
export type AuthMetadataPath =
	| "/api/auth/.well-known/oauth-authorization-server"
	| "/api/auth/.well-known/oauth-protected-resource";

export async function proxyAuthMetadata(
	request: Request,
	path: AuthMetadataPath,
) {
	const upstream = await fetch(new URL(path, request.url), {
		headers: {
			accept: "application/json",
		},
		cache: "no-store",
	});

	return new Response(await upstream.text(), {
		status: upstream.status,
		headers: {
			"Content-Type":
				upstream.headers.get("content-type") ??
				"application/json; charset=utf-8",
			"Cache-Control":
				upstream.headers.get("cache-control") ??
				"public, max-age=15, stale-while-revalidate=15, stale-if-error=86400",
		},
	});
}
