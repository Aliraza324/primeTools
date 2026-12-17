import { lazy } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import Layout from '../components/layout/Layout'

const Home = lazy(() => import('../pages/home/Home'))  
const Tools = lazy(() => import('../pages/tools/Tools'))
const Fba = lazy(() => import('../pages/fba/Fba'))
const About = lazy(() => import('../pages/about/About'))
const Contact = lazy(() => import('../pages/contact/Contact'))
const Blog = lazy(() => import('../pages/blog/Blog'))
const BlogPost = lazy(() => import('../pages/blog/BlogPost'))
const Privacy = lazy(() => import('../pages/legal/Privacy'))
const Terms = lazy(() => import('../pages/legal/Terms'))
const Cookies = lazy(() => import('../pages/legal/Cookies'))
const NotFound = lazy(() => import('../pages/notfound/NotFound'))

const router = createBrowserRouter([
  {
    Component: Layout,
    children: [
      { path: '/', Component: Home },
      { path: '/tools', Component: Tools },
      { path: '/amazon-fba-profit-calculator', Component: Fba },
      { path: '/about-us', Component: About },
      { path: '/contact-us', Component: Contact },
      { path: '/blog', Component: Blog },
      { path: '/blog/:slug', Component: BlogPost },
      { path: '/privacy-policy', Component: Privacy },
      { path: '/terms-of-service', Component: Terms },
      { path: '/cookie-policy', Component: Cookies },
      { path: '*', Component: NotFound },
    ],
  },
])

export default router
