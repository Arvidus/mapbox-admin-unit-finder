import nominatim from "../api/nominatim";
import Provinces from "../provinces";

export const getGeoData = (latitude, longitude) => async dispatch => {

    const response = await nominatim.get(`reverse/`, {
        params: {
            lat: latitude,
            lon: longitude,
            format: "json"
        }
    });

    if (response.data.address.country === "Sverige") {

        console.log(response.data);

        const provinceArray = Provinces;

        let county;
        let municipality;
        let province;

        const getUnitNames = (objectType, unitType) => {
            if (objectType.includes("s " + unitType)) {
                if (objectType.includes("äs " + unitType) || objectType.includes("ås " + unitType) ||
                    objectType.includes("Grums " + unitType) || objectType.includes("fors " + unitType)) {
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

        let tempArray;

        loop1:
            for (let i = 0; i < Object.keys(provinceArray).length; i++) {
                tempArray = provinceArray[Object.keys(provinceArray)[i]];
                for (let j = 0; j < tempArray.length; j++) {
                    if (tempArray[j] === municipality) {
                        province = Object.keys(provinceArray)[i];
                        break loop1;
                    }
                }
            }

        const units = {
            county,
            municipality,
            province
        };

        console.log(units);

        dispatch({type: "FETCH_UNITS", payload: units});
        dispatch({type: "FETCH_COORDINATES", payload: {lat: latitude, lon: longitude}})

    } else {
        alert("Please select coordinates within Swedish territory")
    }
};

/*export const getCoordinates = (latitude, longitude) => (dispatch) => {
    // console.log("Gettin coordinates");
    dispatch({type: "FETCH_COORDINATES", payload: {lat: latitude, lon: longitude}})
};*/

export const getProvinces = () => {
    let provinces = Provinces;
    console.log(provinces);
};