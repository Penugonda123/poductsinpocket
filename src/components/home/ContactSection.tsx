"use client";

import { useState } from "react";
import { Clock, ExternalLink, Loader2, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { siteConfig } from "@/lib/data";
import { LeadForm } from "@/components/shared/LeadForm";
import { SectionHeading } from "@/components/shared/SectionHeading";

type GeoState = {
  status: "idle" | "loading" | "success" | "error" | "unsupported";
  message: string;
  latitude?: number;
  longitude?: number;
};

export function ContactSection() {
  const [geo, setGeo] = useState<GeoState>({
    status: "idle",
    message: "Use auto locate to share your current delivery location."
  });

  const storeMapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.address)}`;
  const detectedMapHref =
    geo.latitude && geo.longitude ? `https://www.google.com/maps?q=${geo.latitude},${geo.longitude}` : "";

  function detectLocation() {
    if (!("geolocation" in navigator)) {
      setGeo({
        status: "unsupported",
        message: "Your browser does not support location detection. Please type your address in the form."
      });
      return;
    }

    setGeo({ status: "loading", message: "Detecting your current location..." });

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const latitude = Number(position.coords.latitude.toFixed(5));
        const longitude = Number(position.coords.longitude.toFixed(5));

        setGeo({
          status: "success",
          message: `Location detected: ${latitude}, ${longitude}`,
          latitude,
          longitude
        });
      },
      () => {
        setGeo({
          status: "error",
          message: "Unable to detect location. Please allow location permission or enter your address manually."
        });
      },
      { enableHighAccuracy: true, maximumAge: 60000, timeout: 12000 }
    );
  }

  const contactCards = [
    {
      Icon: MapPin,
      label: "Store address",
      text: siteConfig.address,
      href: storeMapHref
    },
    {
      Icon: Phone,
      label: "Phone support",
      text: siteConfig.phone,
      href: `tel:${siteConfig.phone}`
    },
    {
      Icon: Mail,
      label: "Email support",
      text: siteConfig.email,
      href: `mailto:${siteConfig.email}`
    },
    {
      Icon: Clock,
      label: "Working hours",
      text: "Open daily: 7:00 AM to 10:00 PM"
    }
  ];

  return (
    <section className="container-page grid gap-10 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
      <div>
        <SectionHeading
          eyebrow="Contact"
          title="Need help with a grocery order?"
          description="Customers can contact the store for bulk orders, delivery zones, product availability, and monthly ration setup."
        />
        <div className="mt-8 grid gap-4">
          {contactCards.map(({ Icon, label, text, href }) => {
            const content = (
              <>
                <Icon className="h-5 w-5 shrink-0 text-leaf-700 dark:text-leaf-300" />
                <span>
                  <span className="block text-xs uppercase tracking-wide text-muted">{label}</span>
                  <span className="mt-1 block">{text}</span>
                </span>
                {href ? <ExternalLink className="ml-auto h-4 w-4 shrink-0 text-muted" aria-hidden="true" /> : null}
              </>
            );

            return href ? (
              <a
                key={text}
                href={href}
                className="surface focus-ring flex gap-3 rounded-md border p-4 text-sm font-semibold transition hover:border-leaf-500"
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
              >
                {content}
              </a>
            ) : (
              <p key={text} className="surface flex gap-3 rounded-md border p-4 text-sm font-semibold">
                {content}
              </p>
            );
          })}
        </div>
        <div className="surface-soft mt-5 rounded-md border p-4" style={{ borderColor: "var(--border)" }}>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-bold">Auto locate delivery address</p>
              <p className="mt-1 text-sm text-muted" aria-live="polite">
                {geo.message}
              </p>
            </div>
            <button
              type="button"
              onClick={detectLocation}
              className="btn-secondary shrink-0"
              disabled={geo.status === "loading"}
            >
              {geo.status === "loading" ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Navigation className="h-4 w-4" />
              )}
              {geo.status === "loading" ? "Detecting..." : "Auto Detect My Location"}
            </button>
          </div>
          {detectedMapHref ? (
            <a
              href={detectedMapHref}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-leaf-700 underline-offset-4 hover:underline dark:text-leaf-300"
            >
              Open detected location in Google Maps
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>
      <LeadForm source="contact" />
    </section>
  );
}
