import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';

import 'mapbox-gl/dist/mapbox-gl.css';
import './index.css';

import StoreProvider from './StoreProvider';
import MapBoxView from './components/MapBoxView/MapBoxView.component';

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <StoreProvider>
            <MapBoxView/>
        </StoreProvider>
    </StrictMode>
);
