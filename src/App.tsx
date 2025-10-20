import { Activity, useState } from 'react'
import TabButton from './components/TabButton'
import Home from './components/Home'
import Contact from './components/Contact'

export default function App() {
  const [activeTab, setActiveTab] = useState('home')

  return (
    <>
      <nav style={{ display: 'flex' }}>
        <TabButton
          isActive={activeTab === 'home'}
          onClick={() => setActiveTab('home')}
        >
          Home
        </TabButton>
        <TabButton
          isActive={activeTab === 'contact'}
          onClick={() => setActiveTab('contact')}
        >
          Contact
        </TabButton>
      </nav>
      <hr />
      <section>
        <Activity mode={activeTab === 'home' ? 'visible' : 'hidden'}>
          < Home />
        </Activity>
        <Activity mode={activeTab === 'contact' ? 'visible' : 'hidden'}>
          <Contact />
        </Activity>
      </section>

    </>
  )
}