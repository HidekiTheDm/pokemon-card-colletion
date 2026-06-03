
import './App.css';
import Page from './Page';
import { Fragment } from 'react/jsx-runtime';
function App() {
  return (
    <div className="App">
      <main>
        {/* Crocodiles under this comment are indicatives of a Fragment */}
        <>
          <header>
            <img src='logo512.png' alt='topImage' width='40px'/>
          </header>

          <Page/>

          <footer>
            <small>© 2026 Almeida Dev. All rights reserved.</small>
          </footer>
        </>
      </main>
    </div>
  );
}

export default App;
