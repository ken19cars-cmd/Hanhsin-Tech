import type { ReactNode } from "react";

const PRODUCT = /(Hang Of ESG（HoESG）|Hang Of ESG|HoESG)/g;

/** Wrap product-name mentions so they stay visible in running text. */
export function markProduct(text: string): ReactNode {
  const parts = text.split(PRODUCT);
  if (parts.length === 1) return text;
  return parts.map((part, index) =>
    part === "HoESG" || part === "Hang Of ESG" || part === "Hang Of ESG（HoESG）" ? (
      <strong key={index} className="product-name">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}
