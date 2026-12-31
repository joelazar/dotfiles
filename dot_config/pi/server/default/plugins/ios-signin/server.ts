// The server facet: on a signed-out page, runs a small script that adds a form to paste an
// owner or device sign-in link. iOS Home Screen web apps have separate storage from Safari
// and links tapped elsewhere open in Safari, so the installed app needs a way to redeem a
// link inside itself. The stylesheet is served from the plugin's public route.

import { contribute, defineFacet } from "@earendil-works/pi-roam/v1";
import { Http, PageHeadScripts } from "@earendil-works/pi-roam/v1/server";
import { iosSigninPlugin } from "./plugin.ts";

const STYLE_PATH = iosSigninPlugin.route("ios-signin.css");

const SIGNED_OUT_SCRIPT = String.raw`(() => {
  const STORAGE = "pi.sign-in";
  const style = document.createElement("link");
  style.rel = "stylesheet";
  style.href = ${JSON.stringify(STYLE_PATH)};
  document.head.append(style);

  const prefixes = ["/_pi-roam/sign-in/owner/", "/_pi-roam/sign-in/link/"];

  const addForm = () => {
    if (document.getElementById("pi-ios-signin")) return;
    const box = document.createElement("section");
    box.id = "pi-ios-signin";
    box.setAttribute("aria-label", "Sign in with a link");

    const title = document.createElement("strong");
    title.textContent = "Sign in with a link";
    const hint = document.createElement("p");
    hint.className = "hint";
    hint.textContent =
      "The Home Screen app keeps its own storage. On a signed-in browser open Settings → Sign-ins and security → Sign in another device, or run pi-roam login --link, then paste the link here.";

    const form = document.createElement("form");
    const input = document.createElement("input");
    input.type = "text";
    input.inputMode = "url";
    input.autocomplete = "off";
    input.autocapitalize = "off";
    input.spellcheck = false;
    input.placeholder = "Paste sign-in link";
    input.setAttribute("aria-label", "Sign-in link");
    const button = document.createElement("button");
    button.type = "submit";
    button.textContent = "Sign in";

    const status = document.createElement("p");
    status.className = "status";
    const show = (text) => {
      status.textContent = text;
    };

    form.append(input, button);
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const raw = input.value.trim();
      if (!raw) return;
      let url;
      try {
        url = new URL(raw);
      } catch {
        show("Paste the full sign-in link.");
        return;
      }
      const prefix = prefixes.find((p) => url.pathname.startsWith(p));
      if (!prefix) {
        show("That is not a Pi Roam sign-in link.");
        return;
      }
      let token = url.hash ? url.hash.slice(1) : url.pathname.slice(prefix.length);
      try {
        token = decodeURIComponent(token);
      } catch {}
      if (!token) {
        show("The link has no token.");
        return;
      }
      button.disabled = true;
      show("Signing in…");
      try {
        const response = await fetch(prefix, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ token }),
        });
        const answer = await response.json().catch(() => undefined);
        if (!response.ok || !answer || typeof answer.token !== "string") {
          show("This link is used up or expired. Make a new one.");
          button.disabled = false;
          return;
        }
        localStorage.setItem(STORAGE, answer.token);
        location.replace(answer.open || "/");
      } catch {
        show("Could not reach Pi. Try again.");
        button.disabled = false;
      }
    });

    box.append(title, hint, form, status);
    document.body.append(box);
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", addForm, { once: true });
  } else {
    addForm();
  }
})();`;

const STYLESHEET = `
#pi-ios-signin {
  position: fixed;
  inset-inline: 0;
  inset-block-end: 0;
  z-index: 100;
  display: grid;
  gap: 10px;
  padding: 16px;
  padding-block-end: calc(16px + env(safe-area-inset-bottom, 0px));
  border-block-start: 1px solid var(--semantic-color-border-secondary, #888);
  background: var(--semantic-color-background-canvas, #1b1b1b);
  color: var(--semantic-color-text-primary, #fcfcfc);
  font: var(--semantic-typography-ui-secondary, 14px/1.4 system-ui, sans-serif);
}
#pi-ios-signin .hint { margin: 0; opacity: 0.75; }
#pi-ios-signin form { display: flex; gap: 8px; }
#pi-ios-signin input {
  flex: 1;
  min-width: 0;
  min-height: 44px;
  box-sizing: border-box;
  padding: 8px 10px;
  border: 1px solid var(--semantic-color-border-secondary, #888);
  border-radius: 8px;
  background: transparent;
  color: inherit;
  font: inherit;
}
#pi-ios-signin button {
  min-height: 44px;
  padding: 8px 14px;
  border: 0;
  border-radius: 8px;
  background: var(--semantic-color-background-primary, #4c8dff);
  color: var(--semantic-color-text-on-primary, #fff);
  font: inherit;
  font-weight: 600;
}
#pi-ios-signin button:disabled { opacity: 0.5; }
#pi-ios-signin .status { margin: 0; min-height: 1.4em; }
`;

const STYLESHEET_BYTES = Buffer.from(STYLESHEET, "utf8");

export default defineFacet((host) => {
	contribute(host, iosSigninPlugin.id("signed-out"), (self) => {
		self.contribute(PageHeadScripts, { source: SIGNED_OUT_SCRIPT, when: "signedOut" });
	});
	contribute(host, iosSigninPlugin.id("stylesheet"), (self) => {
		self.contribute(Http, {
			routes: {
				[`GET ${STYLE_PATH}`]: {
					public: true,
					handler: async () => ({
						kind: "bytes",
						mime: "text/css; charset=utf-8",
						size: STYLESHEET_BYTES.length,
						read: async (offset, length) => STYLESHEET_BYTES.subarray(offset, offset + length),
						headers: { "Cache-Control": "public, max-age=86400" },
					}),
				},
			},
		});
	});
});
