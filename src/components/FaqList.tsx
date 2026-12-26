import type { ReactNode } from "react";
import { Accordion } from "radix-ui";
import { ChevronDown } from "lucide-react";

export type FaqItem = { question: string; answer: ReactNode };

/** Questions that open to show their answer; several can be open at once */
export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <Accordion.Root type="multiple" className="faq-list">
      {items.map((item) => (
        <Accordion.Item
          key={item.question}
          value={item.question}
          className="faq-item"
        >
          <Accordion.Header asChild>
            <h3>
              <Accordion.Trigger className="faq-trigger">
                {item.question}
                <ChevronDown className="faq-chevron" aria-hidden="true" />
              </Accordion.Trigger>
            </h3>
          </Accordion.Header>
          <Accordion.Content className="faq-content">
            <div className="faq-answer">{item.answer}</div>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
