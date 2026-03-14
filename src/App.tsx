import './App.css'

import { Provider, defaultTheme } from '@adobe/react-spectrum'
import AppleFiles from "@spectrum-icons/workflow/AppleFiles";
import { PushDrawer } from './components/PushDrawer';

function App() {
  return (
    <Provider theme={defaultTheme}>
      <div style={{ display: 'flex', height: '100vh' }}>
        <PushDrawer contextualIcon={<AppleFiles />}>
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
        <main style={{ flex: 1 }}>
          <h1>Main Content</h1>
          <p>Content</p>
        </main>
      </div>
    </Provider>
  )
}

export default App
