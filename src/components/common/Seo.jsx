import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const SITE = 'https://primetoolpro.com'

const setTag = (selector, attribute, value) =>
  document.head.querySelector(selector)?.setAttribute(attribute, value)

// Sets the tab title, description and canonical URL for the current page.
const Seo = ({ title, description }) => {
  const { pathname } = useLocation()

  useEffect(() => {
    const fullTitle = title.includes('PrimeToolPro') ? title : `${title} | PrimeToolPro`
    const url = `${SITE}${pathname.replace(/\/*$/, '/')}`

    document.title = fullTitle
    setTag('meta[name="description"]', 'content', description)
    setTag('meta[property="og:title"]', 'content', fullTitle)
    setTag('meta[property="og:description"]', 'content', description)
    setTag('link[rel="canonical"]', 'href', url)
  }, [title, description, pathname])

  return null
}

export default Seo
