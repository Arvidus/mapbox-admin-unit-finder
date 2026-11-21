import { combineReducers } from '@reduxjs/toolkit';

// Reducer that replaces its whole state with the payload of a single action type.
const replaceOn = (actionType, initialState) => (state = initialState, action) =>
    action.type === actionType ? action.payload : state;

// Maps each visit action type to the list in the visits state it appends to.
const VISIT_LISTS = {
    FETCH_PROVINCES: "provinces",
    FETCH_COUNTIES: "counties",
    FETCH_MUNICIPALITIES: "municipalities"
};

const initialVisits = {
    provinces: [],
    counties: [],
    municipalities: []
};

// Records a visited unit once per name.
const visitsReducer = (state = initialVisits, action) => {
    const list = VISIT_LISTS[action.type];
    if (!list || state[list].some(unit => unit.name === action.payload.name)) {
        return state;
    }
    return {...state, [list]: [...state[list], action.payload]};
};

export default combineReducers({
    provinces: replaceOn("FETCH_PROVINCE_ARMS", []),
    counties: replaceOn("FETCH_COUNTY_ARMS", []),
    municipalities: replaceOn("FETCH_MUNICIPAL_ARMS", []),
    coordinates: replaceOn("FETCH_COORDINATES", {}),
    units: replaceOn("FETCH_UNITS", {}),
    visits: visitsReducer
});
