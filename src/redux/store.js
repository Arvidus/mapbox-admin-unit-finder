import {configureStore} from '@reduxjs/toolkit';

import arms from './armsSlice';
import location from './locationSlice';
import visits from './visitsSlice';

// Redux Toolkit includes redux-thunk and Redux DevTools support by default.
export const makeStore = () => configureStore({
    reducer: {arms, location, visits},
});
