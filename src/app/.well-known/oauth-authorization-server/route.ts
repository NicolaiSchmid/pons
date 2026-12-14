import { proxyAuthMetadata } from "@/lib/auth-metadata-proxy";

export function GET(request: Request) {
	return proxyAuthMetadata(
		request,
		"/api/auth/.well-known/oauth-authorization-server",
	);
}
