import React from "react";
import type { WeddingRegistryProps } from './WeddingRegistry';

export function RegistryFooter({
  zelleEmail = "gifts@ammar-and-maram.com",
}: WeddingRegistryProps) {
  return (
    <footer className="footer">
      With love and gratitude — A & M • Questions? Email {zelleEmail ? (<a href={`mailto:${zelleEmail}`}>{zelleEmail}</a>) : "us"}
    </footer>
  );
}