import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import BaiTapThuKinh from './Pages/BaiTapThuKinh.jsx'

createRoot(document.getElementById('root')).render(
  <>
    <BaiTapThuKinh/>
  </>
)
