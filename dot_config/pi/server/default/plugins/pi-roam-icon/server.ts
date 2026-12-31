// The server facet: serves the official Pi mark as the favicon and Home Screen icons under the plugin's
// public routes, and swaps the base page's icon, apple-touch-icon and manifest links to them
// in an always head script.

import { contribute, defineFacet } from "@earendil-works/pi-roam/v1";
import { Http, PageHeadScripts } from "@earendil-works/pi-roam/v1/server";
import { piRoamIconPlugin } from "./plugin.ts";

const FAVICON_PATH = piRoamIconPlugin.route("favicon.svg");
const TOUCH_PATH = piRoamIconPlugin.route("apple-touch-icon.png");
const ICON_192_PATH = piRoamIconPlugin.route("icon-192.png");
const ICON_512_PATH = piRoamIconPlugin.route("icon-512.png");
const MANIFEST_PATH = piRoamIconPlugin.route("manifest.webmanifest");

const FAVICON_SVG = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"120 120 560 560\">\n  <path fill=\"#F09082\" d=\"M165.29 165.29H517.36V400H400V282.65H165.29Z\"/>\n  <path fill=\"#4D9ABF\" d=\"M165.29 282.65H282.65V400H400V517.36H282.65V634.72H165.29Z\"/>\n  <path fill=\"#F1BE58\" d=\"M517.36 400H634.72V634.72H517.36Z\"/>\n</svg>";

const ICON_180_B64 = "iVBORw0KGgoAAAANSUhEUgAAALQAAAC0CAMAAAAKE/YAAAAAIGNIUk0AAHomAACAhAAA+gAAAIDoAAB1MAAA6mAAADqYAAAXcJy6UTwAAAB+UExURRoaGiEeHiUiHpBjXblxZ25SOfKPgPCQgnxQSntPSe+QgiAqLu+Pga2TmqeAgZ1iWeWJfB0gIkF9mk2awEyZvjlogDcsJteBdT95lDhnfTs5PMJ4bkaKq0OAnZl5QNeqUNWoT62KRCEtM5R3PPPAWPC9WMObSjFUZS5OXRwfIIdoqlgAAAAJcEhZcwAAAYAAAAGAAB/kyyIAAAAHdElNRQfqDB8KEQmREybuAAABiElEQVR42u3c226CQBRAUeplaJFeYFCL9dbWav3/H6xam/jAMSmZnOGYvcMDMWGynEAYDSFJiIiIiIiIiIiIiIiISKe7XtB0zP1B0IYa6N7ApQFz9zrokOY0fQCtgc4sok3ONGjQoEGDBg0a9M2inQv280UNfSCHQWutp0cWTw+TaKsXYna99LT97f/uRkc7qUbU+dM87jndf5R6ehZ7iTvTRemr5vxYPGgyjYx+BQ06NNrluU10ZhCdgdZAm7wQm8Va62lmuuNoBxr0raEtrj1Si+jDTOf2buOsPUCD1kHX/0Uf/5SKifbHmR4JFbO3qVR/IqYx01U1l1rMRNlytW5u9R7uSbJraH+uOm0XzT/E8T43X81ttjpo8cuABg0aNGjQoEGDBg0aNGjQoEGbRvtyJ/VddBZdtxkvNnrcZjzQoEGDBg0aNGjQoEGDBg06CtpbRF9qjw+ldBtdeqmWaKmA6H1dCi12bcYbbqWWAd+GVYjt2wwX+w1eRERERERERERERERElCQ/8a8WHjm2wUEAAAAASUVORK5CYII=";
const ICON_192_B64 = "iVBORw0KGgoAAAANSUhEUgAAAMAAAADACAMAAABlApw1AAAAIGNIUk0AAHomAACAhAAA+gAAAIDoAAB1MAAA6mAAADqYAAAXcJy6UTwAAAB7UExURRoaGjgsJmRDPSUmKOaKfe2OgFE4Ne+QgvCQgvKPgVhEQ8qRjsqMiMR4bCxIVVaYukaAnEQyLdaBdUyZvkyawEF/nR0jJvKQgkaJqyEuNDM1MiQiHD89QLCLR9aqUNSoT2VTL7yVSPPAWPC9V3BcMu+9VypDTiY7RFtMLbZnVt4AAAAJcEhZcwAAAYAAAAGAAB/kyyIAAAAHdElNRQfqDB8KEQmREybuAAABw0lEQVR42u3a21LCMBCAYQqNaVWwkIqtqKgc9P2f0NELvelmMLZpVv7/ypGB4Zst3XKYTIiIiIiIiIiIiIiIiIiIaICy6QDNIgKmuem9/CImwNjCFgFZ6V62iAw49Rnak52JAIJHoAWgfgLSYPQDrG5AoR+g/BACAODcAeyBsQHsgV8Dgt4NpATQP4HeR8AERgWwB8YGJLsHyrLs/Luj2ADrqfi+tTQ//zXGpAPISzH/SEwagMsrueu5pzyRCSxu5KqZ3HKVCsCJ1bdr+X6ZBIi9BwYAxD2N9g6IvQcGACg/hADEA4hvJLQAjHZA95dr7IGxAewBAAAAjAvQtAdsN0DNaVS6FlIDEH+oowWQxq9VOAv9O4C1al7E2gF36R9CTSu2vp+v5KaZ3CYewLlGrnqQn+Py8Wkr9hwTUMs1rfyYm5fXndg+JsADCwUcAAD4BDjlAAcAAAAAAM4aoHwT/+lqNAWA+glwLQQAAAAAAJx2ABOIAaib45uc55PrZAC+j9d9AQAAAAAAAAAAAAAAAAAAAAAAANADqLUDuiZQaQeET2B3EOsb0C7kjqEP+r6Xy3oGEBERERERERERERERERHRVx/t40w/MO3hCwAAAABJRU5ErkJggg==";
const ICON_512_B64 = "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";

// iOS fetches a linked touch icon without cookies, so the exe.dev login proxy answers 401 and
// the Home Screen falls back to a letter. Inlined in the page, there is nothing to fetch.
const TOUCH_DATA_URL = `data:image/png;base64,${ICON_180_B64}`;

const FAVICON_BYTES = Buffer.from(FAVICON_SVG, "utf8");
const ICON_180_BYTES = Buffer.from(ICON_180_B64, "base64");
const ICON_192_BYTES = Buffer.from(ICON_192_B64, "base64");
const ICON_512_BYTES = Buffer.from(ICON_512_B64, "base64");

const MANIFEST_BYTES = Buffer.from(
	JSON.stringify({
		name: "Pi Roam",
		short_name: "Pi Roam",
		description: "One Pi per person: your sessions, workspaces and apps",
		id: "/",
		start_url: "/",
		scope: "/",
		display: "standalone",
		background_color: "#1b1b1b",
		theme_color: "#1b1b1b",
		icons: [
			{ src: ICON_192_PATH, sizes: "192x192", type: "image/png", purpose: "any" },
			{ src: ICON_512_PATH, sizes: "512x512", type: "image/png", purpose: "any" },
			{ src: ICON_512_PATH, sizes: "512x512", type: "image/png", purpose: "maskable" },
		],
	}),
	"utf8",
);

const ALWAYS_SCRIPT = String.raw`(() => {
  const ICON = ${JSON.stringify(FAVICON_PATH)};
  const TOUCH = ${JSON.stringify(TOUCH_DATA_URL)};
  const MANIFEST = ${JSON.stringify(MANIFEST_PATH)};
  const swap = () => {
    const setLink = (rel, href, extra) => {
      let link = document.querySelector('link[rel="' + rel + '"]');
      if (!link) {
        link = document.createElement("link");
        link.rel = rel;
        document.head.append(link);
      }
      link.setAttribute("href", href);
      for (const [key, value] of Object.entries(extra || {})) link.setAttribute(key, value);
    };
    setLink("icon", ICON, { type: "image/svg+xml" });
    setLink("apple-touch-icon", TOUCH, {});
    setLink("manifest", MANIFEST, {});
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", swap, { once: true });
  } else {
    swap();
  }
})();`;

const favicon = { public: true, handler: async () => bytes("image/svg+xml", FAVICON_BYTES, "no-cache") };
const touch = { public: true, handler: async () => bytes("image/png", ICON_180_BYTES, "no-cache") };
const icon192 = { public: true, handler: async () => bytes("image/png", ICON_192_BYTES, "no-cache") };
const icon512 = { public: true, handler: async () => bytes("image/png", ICON_512_BYTES, "no-cache") };
const manifest = {
	public: true,
	handler: async () => bytes("application/manifest+json", MANIFEST_BYTES, "no-cache"),
};

const routes = {
	[`GET ${FAVICON_PATH}`]: favicon,
	[`GET ${TOUCH_PATH}`]: touch,
	[`GET ${ICON_192_PATH}`]: icon192,
	[`GET ${ICON_512_PATH}`]: icon512,
	[`GET ${MANIFEST_PATH}`]: manifest,
};

// iOS reads the page's static icon and manifest links (and its own /apple-touch-icon.png
// requests) without running the head script. Wrap those base routes rather than declaring
// conflicting ones: a transform wrap answers from here before the base handler runs.
const basePaths = [
	["GET /icons/favicon.svg", favicon],
	["GET /icons/apple-touch-icon.png", touch],
	["GET /icons/icon-192.png", icon192],
	["GET /icons/icon-512.png", icon512],
	["GET /apple-touch-icon.png", touch],
	["GET /apple-touch-icon-precomposed.png", touch],
	["GET /manifest.webmanifest", manifest],
];

const baseWraps = basePaths.map(([route, replacement], index) => ({
	name: `base-icon-${index}`,
	phase: "transform",
	scope: "all",
	route,
	wrap: async (request, _next, ctx) => replacement.handler(request, ctx),
}));

// iOS reads the page's static head tags, not the DOM changes our always script makes. Rewrite
// the base page HTML: the touch icon is inlined, the others point at the plugin's routes with a
// fresh version query, bypassing any earlier cached base icons.
const ICON_VERSION = "2";
const rewritePage = async (request, next) => {
	const response = await next(request);
	if (response.kind !== "html") return response;
	const body = response.body
		.replace(
			'<link rel="manifest" href="/manifest.webmanifest?v=3">',
			`<link rel="manifest" href="${MANIFEST_PATH}?v=${ICON_VERSION}">`,
		)
		.replace(
			'<link rel="icon" href="/icons/favicon.svg" type="image/svg+xml">',
			`<link rel="icon" href="${FAVICON_PATH}?v=${ICON_VERSION}" type="image/svg+xml">`,
		)
		.replace(
			'<link rel="apple-touch-icon" href="/icons/apple-touch-icon.png">',
			`<link rel="apple-touch-icon" sizes="180x180" href="${TOUCH_DATA_URL}">`,
		);
	return body === response.body ? response : { ...response, body };
};

const pageWraps = ["GET /", "GET /*"].map((route, index) => ({
	name: `page-icons-${index}`,
	phase: "transform",
	scope: "all",
	route,
	wrap: rewritePage,
}));

const wraps = [...baseWraps, ...pageWraps];

function bytes(mime, data, cacheControl) {
	return {
		kind: "bytes",
		mime,
		size: data.length,
		read: async (offset, length) => data.subarray(offset, offset + length),
		headers: { "Cache-Control": cacheControl },
	};
}

export default defineFacet((host) => {
	contribute(host, piRoamIconPlugin.id("head"), (self) => {
		self.contribute(PageHeadScripts, { source: ALWAYS_SCRIPT, when: "always" });
	});
	contribute(host, piRoamIconPlugin.id("icons"), (self) => {
		self.contribute(Http, { routes, wraps });
	});
});
