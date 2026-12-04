import { useEffect } from "react";
import { useLocation } from "react-router-dom";
function script(id, src) {
  if (document.getElementById(id)) return;
  const el = document.createElement("script");
  el.id = id;
  el.async = true;
  el.src = src;
  document.head.append(el);
}
export default function Analytics() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (pathname.endsWith("/book") || pathname.endsWith("/book/"))
      script("ghl-form-helper", "https://link.msgsndr.com/js/form_embed.js");
  }, [pathname]);
  useEffect(() => {
    // Local development and local Lighthouse runs do not create real analytics visits.
    if (
      !import.meta.env.PROD ||
      /^(localhost|127\.0\.0\.1)$/.test(location.hostname)
    )
      return;
    if (!window.fbq) {
      const fbq = function () {
        fbq.callMethod
          ? fbq.callMethod.apply(fbq, arguments)
          : fbq.queue.push(arguments);
      };
      fbq.queue = [];
      fbq.loaded = true;
      fbq.version = "2.0";
      window.fbq = fbq;
      window._fbq = fbq;
      fbq("init", "877511258230415");
    }
    window.fbq("track", "PageView");
    const load = () => {
      window.dataLayer = window.dataLayer || [];
      if (!document.getElementById("kolors-gtm")) {
        window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
        script(
          "kolors-gtm",
          "https://www.googletagmanager.com/gtm.js?id=GTM-5N2KBVDR",
        );
      } else {
        window.dataLayer.push({
          event: "virtual_page_view",
          page_path: pathname,
        });
      }
      script("kolors-meta", "https://connect.facebook.net/en_US/fbevents.js");
    };
    const timer = setTimeout(load, 2500);
    return () => clearTimeout(timer);
  }, [pathname]);
  return null;
}
