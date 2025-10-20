import { Activity, useState } from 'react'
import './App.css'
import Sidebar from './components/Sidebar'


export default function App() {
  const [isShowingSidebar, setIsShowingSidebar] = useState(true)

  return (
    <section className='section'>
      <Activity mode={isShowingSidebar ? 'visible' : 'hidden'}>

        <Sidebar />
      </Activity>

      <main>

        <button onClick={() => setIsShowingSidebar(!isShowingSidebar)} className=''>
          {isShowingSidebar ? 'Hide Sidebar' : 'Show Sidebar'}
        </button>
        <h1>Main content</h1>
      </main>

    </section>
  )
}