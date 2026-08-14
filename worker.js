const GH_USER = "danisadryiran-a11y";
const GH_REPO = "Clod-vdra";
const BRANCH = "main";

const UPSTREAM_SUB_URL =
  `https://raw.githubusercontent.com/${GH_USER}/${GH_REPO}/${BRANCH}/subs/subscription.txt`;
const UPSTREAM_META_URL =
  `https://raw.githubusercontent.com/${GH_USER}/${GH_REPO}/${BRANCH}/subs/meta.json`;

export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/sub") {
      const upstream = await fetch(UPSTREAM_SUB_URL, {
        cf: { cacheTtl: 240, cacheEverything: true },
      });
      const body = await upstream.text();
      return new Response(body, {
        status: 200,
        headers: {
          "content-type": "text/plain; charset=utf-8",
          "cache-control": "public, max-age=240",
          "access-control-allow-origin": "*",
        },
      });
    }

    if (url.pathname === "/meta") {
      const upstream = await fetch(UPSTREAM_META_URL, {
        cf: { cacheTtl: 240, cacheEverything: true },
      });
      const body = await upstream.text();
      return new Response(body, {
        status: 200,
        headers: {
          "content-type": "application/json; charset=utf-8",
          "cache-control": "public, max-age=240",
          "access-control-allow-origin": "*",
        },
      });
    }

    if (url.pathname === "/") {
      return new Response(
        `لینک subscription شما:\n${url.origin}/sub\n\nاطلاعات آپدیت:\n${url.origin}/meta\n`,
        { headers: { "content-type": "text/plain; charset=utf-8" } }
      );
    }

    return new Response("Not found", { status: 404 });
  },
};
