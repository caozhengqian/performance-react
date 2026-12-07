import logo1x from '@/assets/rain1.png'
import logo2x from '@/assets/rain2.png'
import logo3x from '@/assets/rain3.png'
import './App.css'

function App() {

  return (
  <>
    <img
  src={logo1x}
  srcSet={`${logo1x} 1x, ${logo2x} 2x, ${logo3x} 3x`}
  alt="豆包标志"
/>
  </>
  )
}

export default App
