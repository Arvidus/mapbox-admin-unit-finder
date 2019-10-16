import nominatim from "../api/nominatim";

export const getGeoData = (latitude, longitude) => async dispatch => {

    const response = await nominatim.get(`reverse?lat=${latitude}&lon=${longitude}&format=json`);

    console.log(response.data);

    let county;
    let municipality;

    // response.data.objectType.state

    const getUnitNames = (objectType, unitType) => {
        if (objectType.includes("s " + unitType)) {
            if (objectType.includes("äs " + unitType) || objectType.includes("ås " + unitType) ||
                objectType.includes("Grums " + unitType) || objectType.includes("fors " + unitType)){
                return objectType.substring(0, objectType.indexOf(" " + unitType));
            } else {
                return objectType.substring(0, objectType.indexOf("s " + unitType));
            }
        } else if (objectType.includes(" " + unitType)) {
            return objectType.substring(0, objectType.indexOf(" " + unitType));
        } else {
            return objectType;
        }
    };

    county = getUnitNames(response.data.address.state, "län");

    if (response.data.address.county) {
        municipality = getUnitNames(response.data.address.county, "kommun");
    } else if (response.data.address.town) {
        municipality = getUnitNames(response.data.address.town, "kommun");
    }

    /* if (response.data.address.state.includes("s län")) {
         county = response.data.address.state.substring(0, response.data.address.state.indexOf("s län"));
     } else if (response.data.address.state.includes(" län")) {
         county = response.data.address.state.substring(0, response.data.address.state.indexOf(" län"));
     } else {
         county = response.data.address.state;
     }*/

    /*if (response.data.address.county) {
        if (response.data.address.county.includes("s kommun")) {
            municipality = response.data.address.county.substring(0, response.data.address.county.indexOf("s kommun"));
        } else if (response.data.address.county.includes(" kommun")) {
            municipality = response.data.address.county.substring(0, response.data.address.county.indexOf(" kommun"));
        } else {
            municipality = response.data.address.county;
        }
    } else if (response.data.address.town) {
        if (response.data.address.town.includes("s kommun")) {
            municipality = response.data.address.town.substring(0, response.data.address.town.indexOf("s kommun"));
        } else {
            municipality = response.data.address.town.substring(0, response.data.address.town.indexOf(" kommun"));
        }
    }*/

    const units = {
        county,
        municipality
    };

    console.log(units);

    dispatch({type: "FETCH_UNITS", payload: units})
};

export const getCoordinates = (latitude, longitude) => (dispatch) => {
    // console.log("Gettin coordinates");
    dispatch({type: "FETCH_COORDINATES", payload: {lat: latitude, lon: longitude}})
};