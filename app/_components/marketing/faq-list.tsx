"use client";

import { useState } from "react";
import { FaqRow } from "@/app/_components/marketing/faq-row";

export function FaqList({ items }: { items: readonly FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  return (
    <>
      {items.map((item, index) => (
        <FaqRow
          key={item.question}
          item={item}
          index={index}
          isOpen={openIndex === index}
          onToggle={() => setOpenIndex(openIndex === index ? null : index)}
        />
      ))}
    </>
  );
}
