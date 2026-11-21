import axios from 'axios';

const USERNAME = 'arvidus';

const geoNames = axios.create({
    baseURL: 'https://secure.geonames.org/',
});

// Returns the country and first/second-level subdivisions (county and municipality) at a point.
export const fetchCountrySubdivision = async (lat, lng) => {
    const {data} = await geoNames.get('countrySubdivisionJSON', {
        params: {lat, lng, username: USERNAME, level: 2},
    });
    return data;
};
