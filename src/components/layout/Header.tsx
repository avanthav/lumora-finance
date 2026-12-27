import { Logo } from "@/components/layout/Logo";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { site } from "@/data/site";

export function Header() {
  const { name, navLinks, cta, labels } = site;

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <Container className="flex h-16 items-center justify-between gap-6 lg:h-20">
        <Logo name={name} label={labels.home} className="text-primary" />

        <nav aria-label={labels.primaryNav} className="hidden lg:block">
          <ul className="flex items-center gap-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex min-h-11 items-center rounded-control px-3 font-medium underline-offset-4 hover:text-primary hover:underline focus-visible:outline-2 focus-visible:outline-primary"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <ButtonLink href={cta.href} className="max-lg:hidden">
          {cta.label}
        </ButtonLink>

        <MobileMenu
          links={navLinks}
          cta={cta}
          menuLabel={labels.menu}
          navLabel={labels.mobileNav}
        />
      </Container>
    </header>
  );
}
