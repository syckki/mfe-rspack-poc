import * as React from 'react';
import NxWelcome from './nx-welcome';
import { Link, Route, Routes } from 'react-router-dom';

const Micro1 = React.lazy(() => import('micro1/Module'));
const Micro2 = React.lazy(() => import('micro2/Module'));

export function App() {
  return (
    <React.Suspense fallback={null}>
      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/micro1">Micro1</Link>
        </li>
        <li>
          <Link to="/micro2">Micro2</Link>
        </li>
      </ul>
      <Routes>
        <Route path="/" element={<NxWelcome title="host" />} />
        <Route path="/micro1" element={<Micro1 />} />
        <Route path="/micro2" element={<Micro2 />} />
      </Routes>
    </React.Suspense>
  );
}

export default App;
