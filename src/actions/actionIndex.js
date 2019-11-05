import geoNames from "../api/geoNames";
import Provinces from "../provinces";

export const getGeoData = (latitude, longitude) => async dispatch => {

    const userName = "arvidus";

    const response = await geoNames.get(`countrySubdivisionJSON`, {
        params: {
            lat: latitude,
            lng: longitude,
            username: "arvidus",
            level: 2
        }
    });

    if (response.data.countryName === "Sweden") {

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

        county = getUnitNames(response.data.adminName1, "län");

        if (response.data.adminName2.includes("Kommun")) {
            municipality = getUnitNames(response.data.adminName2, "Kommun");
        } else if (response.data.adminName2.includes("kommun")) {
            municipality = getUnitNames(response.data.adminName2, "kommun");
        } else if (response.data.adminName2.includes("Municipality")) {
            municipality = getUnitNames(response.data.adminName2, "Municipality");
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