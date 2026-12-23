/**
 * When AdSense can take ad requests (browser only).
 *
 * adsbygoogle.js accepts a push before its second script (show_ads_impl) has loaded, but then
 * ties it to a slot at once and measures that slot only later. If the visitor has changed page or
 * layout meanwhile, the slot has no width and AdSense logs "No slot size for availableWidth=0".
 * Once show_ads_impl is loaded, a push is handled immediately, so slots wait for that.
 */
const IMPL_SCRIPT = "/show_ads_impl";
/** If Google renames that script, ads are still requested this long after adsbygoogle.js is ready. */
const FALLBACK_MS = 5000;
const POLL_MS = 500;

const waitForAds = (): Promise<void> =>
  new Promise((resolve) => {
    // Script load events don't bubble, but they can be captured on the document.
    const onLoad = ({ target }: Event) => {
      if (target instanceof HTMLScriptElement && target.src.includes(IMPL_SCRIPT)) done();
    };
    let fallback: ReturnType<typeof setTimeout> | undefined;
    const poll = setInterval(() => {
      const queue = window.adsbygoogle as { loaded?: boolean } | undefined;
      if (!queue?.loaded) return;
      clearInterval(poll);
      fallback = setTimeout(done, FALLBACK_MS);
    }, POLL_MS);
    const done = () => {
      document.removeEventListener("load", onLoad, true);
      clearInterval(poll);
      clearTimeout(fallback);
      resolve();
    };
    document.addEventListener("load", onLoad, true);
  });

/** Never settles on the server, or while AdSense is blocked. Started on import, before AdSense loads. */
export const adsReady: Promise<void> = typeof window === "undefined" ? new Promise(() => undefined) : waitForAds();
