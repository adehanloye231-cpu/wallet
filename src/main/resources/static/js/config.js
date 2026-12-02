// Tells the website where the backend lives.
// 1) Deploy the backend on Render.
// 2) Paste its address below (no trailing slash).
(function () {
    const RENDER_URL = "https://YOUR-SERVICE.onrender.com";

    // On Vercel call Render; locally or on Render itself use the same server
    const base = location.hostname.endsWith("vercel.app") ? RENDER_URL : "";
    window.API_BASE = base;

    const nativeFetch = window.fetch.bind(window);
    window.fetch = function (input, init) {
        if (typeof input === "string" && input.startsWith("/api/")) {
            input = base + input;
        }
        return nativeFetch(input, init);
    };
})();
