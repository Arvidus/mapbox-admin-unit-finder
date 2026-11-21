import provinces from '../data/provinces.json';

const MUNICIPALITY_SUFFIXES = ['Kommun', 'kommun', 'Municipality'];

// Names where the "s" before the suffix belongs to the name itself (e.g. "Grums kommun").
const KEEP_S_ENDINGS = ['äs', 'ås', 'Grums', 'fors'];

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

const getMunicipality = (adminName2 = '') => {
    const suffix = MUNICIPALITY_SUFFIXES.find(s => adminName2.includes(s));
    return suffix ? stripUnitSuffix(adminName2, suffix) : undefined;
};

const getProvince = (municipality) =>
    Object.entries(provinces).find(([, municipalities]) => municipalities.includes(municipality))?.[0];

// Converts a GeoNames country-subdivision response into unit names: {county, municipality, province}.
export const parseAdminUnits = ({adminName1, adminName2}) => {
    const county = stripUnitSuffix(adminName1, 'län');
    const municipality = getMunicipality(adminName2);
    const province = getProvince(municipality);
    return {county, municipality, province};
};
