"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { siteConfig } from "@/lib/config";

/**
 * The QR code that opens the app's download page.
 *
 * Drawn in the browser rather than on the server so the section around it stays a plain component: the admin
 * panel's preview renders these sections in the browser, and an async component cannot be rendered there.
 * The square keeps its size while the code is being drawn, so nothing jumps.
 */
export function AppQr({ label }: { label: string }) {
  const [svg, setSvg] = useState("");

  useEffect(() => {
    let current = true;
    void QRCode.toString(`${siteConfig.siteUrl}/app`, {
      type: "svg",
      margin: 0,
      errorCorrectionLevel: "M",
      color: { dark: "#0b1220", light: "#ffffff" },
    }).then((drawn) => { if (current) setSvg(drawn); });
    return () => { current = false; };
  }, []);

  return (
    <div
      className="size-24 shrink-0 rounded-2xl bg-white p-2 [&_svg]:size-full"
      role="img"
      aria-label={label}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
