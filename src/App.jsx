import { Suspense } from 'react'
import { RouterProvider } from 'react-router-dom'
import router from './routes/routes'

const App = () => (
  <Suspense fallback={null}><RouterProvider router={router} /></Suspense>
)

export default App
