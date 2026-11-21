import geoNames from "../../api/geoNames.api";
import provinces from "../../provinces";

const GEONAMES_USERNAME = "arvidus";

const MUNICIPALITY_SUFFIXES = ["Kommun", "kommun", "Municipality"];

// Names where the "s" before the suffix belongs to the name itself (e.g. "Grums kommun").
const KEEP_S_ENDINGS = ["äs", "ås", "Grums", "fors"];

const VISIT_ACTIONS = {
    Province: "FETCH_PROVINCES",
    County: "FETCH_COUNTIES",
    Municipality: "FETCH_MUNICIPALITIES"
};

// "Hallands län" -> "Halland", "Grums kommun" -> "Grums", "Stockholm" -> "Stockholm"
const stripUnitSuffix = (fullName, suffix) => {
    if (fullName.includes(`s ${suffix}`)) {
        const keepS = KEEP_S_ENDINGS.some(ending => fullName.includes(`${ending} ${suffix}`));
        return fullName.substring(0, fullName.indexOf(keepS ? ` ${suffix}` : `s ${suffix}`));
    }
    if (fullName.includes(` ${suffix}`)) {
        return fullName.substring(0, fullName.indexOf(` ${suffix}`));
    }
    return fullName;
};

const getMunicipality = (adminName2 = "") => {
    const suffix = MUNICIPALITY_SUFFIXES.find(s => adminName2.includes(s));
    return suffix ? stripUnitSuffix(adminName2, suffix) : undefined;
};

const getProvince = (municipality) =>
    Object.entries(provinces).find(([, municipalities]) => municipalities.includes(municipality))?.[0];

export const getGeoData = (latitude, longitude) => async dispatch => {
    dispatch({type: "FETCH_COORDINATES", payload: {lat: latitude, lon: longitude}});

    const {data} = await geoNames.get("countrySubdivisionJSON", {
        params: {
            lat: latitude,
            lng: longitude,
            username: GEONAMES_USERNAME,
            level: 2
        }
    });

    if (data.countryName !== "Sweden") {
        alert("Please select coordinates within Swedish territory");
        return;
    }

    const county = stripUnitSuffix(data.adminName1, "län");
    const municipality = getMunicipality(data.adminName2);
    const province = getProvince(municipality);

    dispatch({type: "FETCH_UNITS", payload: {county, municipality, province}});
};

export const setVisits = (unit) => dispatch => {
    const type = VISIT_ACTIONS[unit.unitType];
    if (type) {
        dispatch({type, payload: unit});
    }
};
