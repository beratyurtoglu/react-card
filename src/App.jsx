import './App.css'
import Card from './components/Card'

function App() {
  return (
  <>
    <div className='cards'>
      <Card img="/img/resim1.jpg" desc="Russian Soyuz Spacecraft Orbits Earth Successfully with Vital Supplies for International Space Station Mission" />
      <Card img="/img/resim2.jpg" desc="Giant Ground Satellite Dish Captures Deep Space Signals Amid Stunning Sunset in Remote Observation Facility" />
      <Card img="/img/resim3.jpg" desc="Nile River Cuts Through Egypt’s Desert, Creating Fertile Green Path to the Mediterranean Sea" />
      <Card img="/img/resim4.jpg" desc="High-Resolution Satellite Map Reveals Earth's Geographical Diversity from Deserts to Rivers" />
    </div>
  </>
  )
}

export default App
