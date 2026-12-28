import { BrandMark } from "@/components/BrandMark";
import { FOOTER_COLUMNS } from "@/lib/product-data";

export function Footer() {
  return (
    <footer className="border-t border-canvas/10 bg-obsidian text-canvas/75">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a
              href="#origin"
              className="inline-flex items-center gap-2.5 text-canvas"
            >
              <BrandMark className="h-7 w-7 text-canvas" />
              <span className="flex flex-col leading-none">
                <span className="text-[15px] font-semibold tracking-[0.18em]">
                  AURELIA
                </span>
                <span className="mt-0.5 text-[10px] font-medium tracking-[0.22em] text-canvas/55 uppercase">
                  Apiaries
                </span>
              </span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-[1.7] text-canvas/60">
              Single-origin golden honey harvested, tested, and bottled under
              international food safety standards for modern retail and
              enterprise partners.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.heading}>
                <h3 className="text-[11px] font-semibold tracking-[0.16em] text-canvas uppercase">
                  {column.heading}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm text-canvas/60 transition-colors hover:text-amber-bright"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-canvas/10 pt-8 text-xs text-canvas/45 sm:flex-row sm:items-center">
          <p>© 2026 Aurelia Apiaries Ltd. All rights reserved.</p>
          <p>ISO 22000 • HACCP • NMR Authenticity Verified</p>
        </div>
      </div>
    </footer>
  );
}
