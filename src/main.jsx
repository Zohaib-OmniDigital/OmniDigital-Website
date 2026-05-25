import React, { Suspense, lazy } from "react"
import ReactDOM from "react-dom/client"
import { BrowserRouter } from "react-router-dom"
import "./index.css"
import { Toaster } from "./components/ui/toaster"

const Loading = () => (
  <div className="min-h-screen flex items-center justify-center bg-white">
    <div className="animate-spin rounded-full h-32 w-32 border-t-4 border-b-4 border-blue-500"></div>
  </div>
)

const App = lazy(() => import("./App"))

const rootElement = document.getElementById("root")

if (!rootElement) {
  throw new Error("Failed to find the root element. The 'root' div is missing from your index.html.")
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <BrowserRouter>
      <Suspense fallback={<Loading />}>
        <App />
        <Toaster />
      </Suspense>
    </BrowserRouter>
  </React.StrictMode>
)