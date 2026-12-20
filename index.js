const COLLECTION = "doodlemaster";
const ATOMIC_API = "https://wax.api.atomicassets.io";

function json(data, status = 200, origin = "*") {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "access-control-allow-origin": origin,
      "access-control-allow-methods": "GET, OPTIONS",
      "access-control-allow-headers": "content-type"
    }
  });
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowed = env.ALLOWED_ORIGIN || "";
    const corsOrigin = allowed && origin === allowed ? allowed : "null";
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: {
        "access-control-allow-origin": corsOrigin,
        "access-control-allow-methods": "GET, OPTIONS",
        "access-control-allow-headers": "content-type",
        "vary": "Origin"
      }});
    }
    const url = new URL(request.url);
    if (url.pathname === "/api/health" && request.method === "GET") {
      return json({ ok: true, service: "haxed-ape-society-api", network: "wax-mainnet" }, 200, corsOrigin);
    }
    if (url.pathname === "/api/nfts" && request.method === "GET") {
      const owner = (url.searchParams.get("owner") || "").trim();
      if (!/^[a-z1-5.]{1,13}$/.test(owner)) return json({ error: "Invalid WAX account name." }, 400, corsOrigin);
      try {
        const all = [];
        let page = 1;
        const limit = 100;
        while (page <= 20) {
          const endpoint = new URL("/atomicassets/v1/assets", ATOMIC_API);
          endpoint.search = new URLSearchParams({
            owner,
            collection_name: COLLECTION,
            page: String(page),
            limit: String(limit),
            order: "desc",
            sort: "asset_id"
          });
          const upstream = await fetch(endpoint, { headers: { "accept": "application/json" } });
          if (!upstream.ok) throw new Error(`AtomicAssets API returned ${upstream.status}`);
          const payload = await upstream.json();
          const rows = Array.isArray(payload.data) ? payload.data : [];
          all.push(...rows);
          if (rows.length < limit) break;
          page++;
        }
        return json({ owner, collection: COLLECTION, network: "wax-mainnet", count: all.length, data: all }, 200, corsOrigin);
      } catch (err) {
        return json({ error: "Unable to verify NFTs from WAX right now.", detail: String(err.message || err) }, 502, corsOrigin);
      }
    }
    return json({ error: "Not found" }, 404, corsOrigin);
  }
};
