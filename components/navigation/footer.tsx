import Image from 'next/image'
import Link from 'next/link'

import { Settings } from '@/types/settings'

export function Footer() {
  return (
    <footer className="flex h-16 w-full flex-wrap items-center justify-center gap-4 border-t px-2 py-3 text-sm text-foreground sm:justify-between sm:gap-0 sm:px-4 sm:py-0 lg:px-8">
      <p className="items-center">
        Desenvolvido por {' '}
        <Link
          aria-label="Josué Juca"
          className="font-semibold"
          href="https://josuejuca.com/"
          target="_blank"
          title="Josué Juca"
        >
          Juca
        </Link>
        
      </p>
      {Settings.branding !== false && (
        <div className="hidden items-center md:block">
          <Link
            aria-label="Josué Juca"
            className="font-semibold"
            href="https://josuejuca.com/"
            target="_blank"
            title="Josué Juca"
          >
            <Image
              alt="Docs backoffice main logo"
              aria-label="Docs backoffice main logo"
              height={30}
              priority={false}
              src="/logo.svg"
              title="Docs backoffice main logo"
              width={30}
            />
          </Link>
        </div>
      )}
    </footer>
  )
}
