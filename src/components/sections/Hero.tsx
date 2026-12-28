import { ChatTrigger } from "@/components/chat/ChatTrigger";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Moonstone } from "@/components/ui/Moonstone";
import { hero } from "@/data/hero";

const HEADING_ID = "hero-heading";

export function Hero() {
  const { title, description, primaryCta, secondaryCta } = hero;

  return (
    <section
      aria-labelledby={HEADING_ID}
      className="overflow-hidden bg-primary text-primary-foreground"
    >
      <Container className="grid gap-12 pt-14 sm:pt-20 lg:grid-cols-2 lg:gap-8 lg:pt-24">
        <div className="lg:pb-28">
          <h1
            id={HEADING_ID}
            className="font-display text-6xl leading-[0.9] font-bold text-balance sm:text-7xl xl:text-8xl"
          >
            {title}
          </h1>
          <p className="mt-6 max-w-lg text-xl text-pretty">{description}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ChatTrigger prompt={primaryCta} variant="inverse" />
            <ButtonLink href={secondaryCta.href} variant="inverse-outline">
              {secondaryCta.label}
            </ButtonLink>
          </div>
        </div>
        <Moonstone className="mx-auto max-w-2xl self-end lg:w-[120%] lg:max-w-none" />
      </Container>
    </section>
  );
}
