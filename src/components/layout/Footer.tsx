import { Logo } from "@/components/layout/Logo";
import { Container } from "@/components/ui/Container";
import { site } from "@/data/site";

export function Footer() {
  const { name, tagline, navLinks, footer, labels } = site;

  return (
    <footer className="bg-primary text-primary-foreground">
      <Container className="pt-12 pb-28 lg:pt-16">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <Logo name={name} label={labels.home} />
            <p className="mt-2">{tagline}</p>
          </div>
          <nav aria-label={labels.footerNav}>
            <ul className="flex flex-wrap gap-x-6">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-11 items-center rounded-control font-medium underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-primary-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-primary-foreground/30 pt-6 sm:flex-row sm:justify-between">
          <p>{footer.copyright}</p>
          <p className="font-semibold">{footer.disclaimer}</p>
        </div>
      </Container>
    </footer>
  );
}
