// import {  StrictMode } from 'react'
import { Suspense, lazy, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.tsx'
const App = lazy(() => import('./App.tsx'))

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <div>
      <p id="watch">测试Suspense+loading渲染是否增加了重排(Layout)重绘(Paint)1</p>
      <Suspense fallback={<div>Loading...</div>}>
        <App />
      </Suspense>
    </div>
  </StrictMode>,
)
