import Image from 'next/image'
import Link from 'next/link'
import { Phone, Mail, MapPin } from 'lucide-react'

export function Footer() {
  return (
    <footer className="relative border-t border-primary/15 bg-navy-deep">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="flex items-center gap-3">
            <span className="relative h-11 w-11 overflow-hidden rounded-full ring-1 ring-primary/40">
              <Image
                src="/images/srisakthi-logo.jpeg"
                alt="Srisakthi Chits & Finance"
                fill
                className="object-cover"
              />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-heading text-sm font-bold">SRISAKTHI</span>
              <span className="text-[10px] tracking-[0.3em] text-primary">
                CHITS &amp; FINANCE
              </span>
            </span>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Building financial security together since 2004.
          </p>
        </div>

        <div>
          <h4 className="font-heading text-sm font-semibold text-primary">
            Explore
          </h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            {[
              ['Plans', '#plans'],
              ['How It Works', '#how-it-works'],
              ['Calculator', '#calculator'],
              ['Knowledge Center', '#knowledge'],
            ].map(([l, h]) => (
              <li key={l}>
                <Link href={h} className="hover:text-primary">
                  {l}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-heading text-sm font-semibold text-primary">
            Portals
          </h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            {[
              ['Member Portal', '/portal'],
              ['Admin Dashboard', '/admin'],
              ['Super Admin', '/super-admin'],
              ['Contact', '#contact'],
            ].map(([l, h]) => (
              <li key={l}>
                <Link href={h} className="hover:text-primary">
                  {l}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-heading text-sm font-semibold text-primary">
            Reach Us
          </h4>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-primary" /> +91 98765 43210
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-primary" /> care@srisakthichits.in
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 text-primary" /> 24 Gold Tower,
              Anna Salai, Chennai 600002
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary/10 py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Srisakthi Chits &amp; Finance. All rights
        reserved.
      </div>
    </footer>
  )
}
