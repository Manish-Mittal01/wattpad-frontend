import { Outlet } from 'react-router';
import './common.css';
import './custom.css';
import { Toaster } from './components/ui/sonner';

function App() {
  return (
    <>
      <Outlet />
      <Toaster theme="light" richColors position="top-right" closeButton={true} visibleToasts={1} />
    </>
  );
}

export default App;
