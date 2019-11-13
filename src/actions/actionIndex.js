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

        loop1:
            for (let key of Object.keys(provinceArray)) {
                for (let subKey of provinceArray[key]) {
                    if (subKey === municipality) {
                        console.log(key);
                        province = key;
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