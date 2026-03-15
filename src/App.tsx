import './App.css'

import { Provider, defaultTheme } from '@adobe/react-spectrum'
import AppleFiles from "@spectrum-icons/workflow/AppleFiles";
import { Button } from 'react-aria-components';
import { PushDrawer } from './components/PushDrawer';
import { useState } from 'react';

function App() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  
  return (
    <Provider theme={defaultTheme}>
      <div style={{ display: 'flex', height: '100vh' }}>
        <PushDrawer
          contextualIcon={<AppleFiles />}
          isOpen={isDrawerOpen}
          onIsOpenChange={setIsDrawerOpen}
        >
          <h1>hey buddy hey buddy hey buddy hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
          <h1>hey buddy</h1>
        </PushDrawer>
        <main style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
          <div>
            <h1>Main Content</h1>
            <p>Content</p>
          </div>
          <Button
            onClick={() => setIsDrawerOpen(!isDrawerOpen)}
            style={{ height: 'fit-content', margin: 32 }}
          >
            Toggle Drawer
          </Button>
        </main>
      </div>
    </Provider>
  )
}

export default App
