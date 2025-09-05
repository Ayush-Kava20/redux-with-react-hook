import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import ProductsProvider from './context/products-context';

import './index.css';
import App from './App';
import configureStore from './hooks-store/product-store';

// const rootReducer = combineReducers({
//   shop: productReducer,
// });

// const store = createStore(rootReducer);
configureStore();

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <BrowserRouter>
      <App />
    </BrowserRouter>
);
