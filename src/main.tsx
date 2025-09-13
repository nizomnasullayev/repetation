import { createRoot } from 'react-dom/client'
import "bootstrap/dist/css/bootstrap.min.css"
import { ToastContainer } from 'react-toastify';
import App from './components/App';
// import InfiniteScroll from './components/InfinteScroll';

createRoot(document.getElementById('root')!).render(
  <>
    <App />
    <ToastContainer />
  </>
)