// design-sync shim for @/i18n/navigation: next-intl's createNavigation needs the
// Next.js router, which doesn't exist in Claude Design. Links render as plain <a>.
import {forwardRef, type AnchorHTMLAttributes} from 'react'

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  href: string | {pathname: string}
  locale?: string
  prefetch?: boolean
  scroll?: boolean
  replace?: boolean
}

export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  {href, locale: _locale, prefetch: _prefetch, scroll: _scroll, replace: _replace, ...rest},
  ref,
) {
  return <a ref={ref} href={typeof href === 'string' ? href : href.pathname} {...rest} />
})

export const redirect = () => {}
export const usePathname = () => '/'
export const useRouter = () => ({push() {}, replace() {}, back() {}, prefetch() {}, refresh() {}})
export const getPathname = ({href}: {href: string}) => href
