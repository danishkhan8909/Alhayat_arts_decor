"use client";

import { businessConfig } from "@/data/business";

export default function EmailLink({ className = "" }) {
  const email = businessConfig.email;
  const mailtoHref = `mailto:${email}`;
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    email
  )}`;

  const handleClick = (e) => {
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    if (!isMobile) {
      e.preventDefault();
      window.open(gmailUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <a href={mailtoHref} onClick={handleClick} className={className}>
      {email}
    </a>
  );
}
