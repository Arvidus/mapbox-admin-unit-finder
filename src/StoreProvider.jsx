import {useState} from 'react';
import {Provider} from 'react-redux';

import {makeStore} from './redux/store';

export default function StoreProvider({children}) {
    // Create the store once per client session.
    const [store] = useState(makeStore);

    return <Provider store={store}>{children}</Provider>;
}
