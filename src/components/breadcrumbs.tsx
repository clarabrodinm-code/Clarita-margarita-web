import Link from "next/link";
import { breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "./json-ld";

export function Breadcrumbs({ items }: { items: { name: string; href: string }[] }) {
  return (
    <>
      <nav className="crumbs" aria-label="Miga de pan">
        {items.map((item, index) => (
          <span key={`${item.name}-${index}`}>
            {index > 0 ? <span aria-hidden="true"> / </span> : null}
            {index < items.length - 1 ? (
              <Link href={item.href}>{item.name}</Link>
            ) : (
              <span aria-current="page">{item.name}</span>
            )}
          </span>
        ))}
      </nav>
      <JsonLd data={breadcrumbSchema(items)} />
    </>
  );
}
