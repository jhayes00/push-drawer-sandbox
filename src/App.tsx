import './App.css'
import { Provider, defaultTheme } from '@adobe/react-spectrum'

function App() {
  return (
    <Provider theme={defaultTheme}>
      <section>
        <h1>PushDrawer Content</h1>
        <p>Content</p>
      </section>
      <main>
        <h1>Main Content</h1>
        <p>Content</p>
      </main>
    </Provider>
  )
}

export default App
