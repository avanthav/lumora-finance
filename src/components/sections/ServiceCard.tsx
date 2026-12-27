import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { TextLink } from "@/components/ui/TextLink";
import type { Service } from "@/types/content";

interface ServiceCardProps {
  service: Service;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const { name, description, icon, facts, link } = service;

  return (
    <Card as="li" className="flex flex-col">
      <div className="flex items-center gap-3">
        <Icon name={icon} className="size-9 shrink-0 text-primary" />
        <h3 className="font-display text-3xl leading-none font-bold">{name}</h3>
      </div>
      <p className="mt-4 text-pretty text-muted">{description}</p>
      <dl className="mt-6 mb-6 divide-y divide-border border-y border-border">
        {facts.map((fact) => (
          <div
            key={fact.label}
            className="flex flex-wrap justify-between gap-x-4 py-2.5"
          >
            <dt className="text-muted">{fact.label}</dt>
            <dd className="font-medium">{fact.value}</dd>
          </div>
        ))}
      </dl>
      <TextLink href={link.href} className="mt-auto self-start">
        {link.label}
      </TextLink>
    </Card>
  );
}
