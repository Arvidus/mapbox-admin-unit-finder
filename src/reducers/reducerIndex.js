import { combineReducers } from 'redux';

/*const provinceReducer = (state = [], action) => {
    switch (action.type) {
        case "FETCH_PROVINCE_ARMS":
            return action.payload;
        default:
            return state
    }
};*/
const countyReducer = (state = [], action) => {
       switch (action.type) {
           case "FETCH_COUNTY_ARMS":
               return action.payload;
           default:
               return state
       }
};
const municipalityReducer = (state = [], action) => {
    switch (action.type) {
        case "FETCH_MUNICIPAL_ARMS":
            return action.payload;
        default:
            return state
    }
};
const coordinatesReducer = (state = {lat: 59.3329927, lon: 17.9811692}, action) => {
    switch (action.type) {
        case "FETCH_COORDINATES":
            return action.payload;
        default:
            return state
    }
};
const unitsReducer = (state = {}, action) => {
    switch (action.type) {
        case "FETCH_UNITS":
            return action.payload;
        default:
            return state
    }
};

export default combineReducers({
    // provinces: provinceReducer,
    counties: countyReducer,
    municipalities: municipalityReducer,
    coordinates: coordinatesReducer,
    units: unitsReducer
});