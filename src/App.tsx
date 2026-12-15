import logo1x from '@/assets/rain1.png'
import logo2x from '@/assets/rain2.png'
import logo3x from '@/assets/rain3.png'
import './App.css'

function App() {

  return (
  <div>
    <picture >
      <source media="(max-width: 599.98px)" srcSet={logo1x} />
      <source  media="(min-width: 600px) and (max-width: 999.98px)" srcSet={logo2x} />
      <source  media="(min-width: 1000px)" srcSet={logo3x} />
      <img  style={{width:'200px',height:'200px'}} src={logo3x} alt="DeepSeek" width="32" height="32" />
    </picture>
  </div>
  )
}

export default App
