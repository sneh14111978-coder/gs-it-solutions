"use client";

import Script from "next/script";
import * as React from "react";
import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import { useConsent } from "./ConsentProvider";

// Read at send time, so withdrawing consent also stops an already loaded script.
let analyticsAllowed = false;

/**
 * Loads Vercel Web Analytics and Google Analytics only after the visitor accepts the Analytics category.
 * Marketing pixels would be gated the same way using `consent.marketing`.
 */
export function Analytics() {
  const { consent } = useConsent();
  const id = process.env.NEXT_PUBLIC_GA_ID;
  const allowed = Boolean(id && consent?.analytics);

  React.useEffect(() => {
    analyticsAllowed = Boolean(consent?.analytics);
  }, [consent?.analytics]);

  React.useEffect(() => {
    if (!id) return;
    // If analytics consent is withdrawn later, tell GA to stop collecting.
    (window as unknown as Record<string, unknown>)[`ga-disable-${id}`] = !allowed;
  }, [allowed, id]);

  if (!consent?.analytics) return null;
  analyticsAllowed = true;
  return (
    <>
      <VercelAnalytics beforeSend={(event) => (analyticsAllowed ? event : null)} />
      {allowed && id && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}',{anonymize_ip:true});`}
          </Script>
        </>
      )}
    </>
  );
}
