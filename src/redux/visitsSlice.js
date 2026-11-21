import {createSlice} from '@reduxjs/toolkit';

import {emptyListsPerUnitType, UNIT_TYPE_BY_NAME} from '../unitTypes';

const visitsSlice = createSlice({
    name: 'visits',
    initialState: emptyListsPerUnitType(),
    reducers: {
        // Records a visited unit's coat of arms, once per name.
        unitVisited(state, action) {
            const unit = action.payload;
            const key = UNIT_TYPE_BY_NAME[unit.unitType]?.key;
            if (key && !state[key].some(visited => visited.name === unit.name)) {
                state[key].push(unit);
            }
        },
    },
});

export const {unitVisited} = visitsSlice.actions;

export default visitsSlice.reducer;
