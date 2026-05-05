import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter } from 'react-router'
import { AppRouters } from './AppRouters/AppRouters.tsx'

createRoot(document.getElementById('root')!).render(
    <>
        <BrowserRouter>
            <AppRouters />
        </BrowserRouter>
    </>
)
