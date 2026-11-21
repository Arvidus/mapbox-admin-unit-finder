import {configureStore} from '@reduxjs/toolkit';

import reducer from './reducers/reducerIndex.reducers';

// Redux Toolkit includes redux-thunk and Redux DevTools support by default.
export const makeStore = () => configureStore({reducer});
