
import wikipedia from "../api/wikipedia";

// https://sv.wikipedia.org/w/api.php?format=json&formatversion=2&action=query&prop=images&titles=Landskap_i_Sverige&imlimit=500&pltitles&inprop=url&origin=*
// https://sv.wikipedia.org/w/api.php?format=json&formatversion=2&action=query&prop=images&titles=Sveriges_l%C3%A4n&imlimit=500&pltitles&inprop=url&origin=*
// https://sv.wikipedia.org/w/api.php?format=json&formatversion=2&action=query&prop=images&titles=Kommunvapen_i_Sverige&imlimit=500&pltitles&inprop=url&origin=*

const buildUrl = function (title) {
    return `https://sv.wikipedia.org/w/api.php?format=json&formatversion=2&action=query&prop=images&titles=${title}&imlimit=500&pltitles&inprop=url&origin=*`;
};

const buildUrlArray = function (response) {

    // console.log(response.data.query.pages[0].images.length);

    let imageUrlArray = [];

    response.data.query.pages[0].images.forEach(function (page) {

        if (page.title.toLowerCase().includes("halmstad")){
            imageUrlArray = [...imageUrlArray,
                "https://commons.wikimedia.org/wiki/Special:FilePath/File:Halmstad_vapen.svg?width=50"]
        } else if (page.title.toLowerCase().includes("landskrona")) {
            imageUrlArray = [...imageUrlArray,
                "https://commons.wikimedia.org/wiki/Special:FilePath/File:Landskrona_vapen.svg?width=50"]
        }
        else if (page.title.toLowerCase().includes("vapen") || page.title.toLowerCase().includes("arms")) {
            imageUrlArray = [...imageUrlArray, "https://commons.wikimedia.org/wiki/Special:FilePath/"
            + page.title.split(' ').join('_').split('Fil:').join('File:') + "?width=50"];
        }

    });

    // console.log(imageUrlArray);

    return imageUrlArray;
};

export const getArms = () => async dispatch => {

    const provinceUrl = buildUrl("Galleri_över_landskapsvapen_i_Sverige");
    const countyUrl = buildUrl("Galleri_över_länsvapen_i_Sverige");
    const municipalityUrl = buildUrl("Kommunvapen_i_Sverige");

    const provinceResponse = await wikipedia.get(provinceUrl);
    const countyResponse = await wikipedia.get(countyUrl);
    const municipalityResponse = await wikipedia.get(municipalityUrl);

    const provinceArray = buildUrlArray(provinceResponse);
    const countyArray = buildUrlArray(countyResponse);
    const municipalityArray = buildUrlArray(municipalityResponse);

    dispatch({ type: "FETCH_PROVINCE_ARMS", payload: provinceArray });
    dispatch({type: "FETCH_COUNTY_ARMS", payload: countyArray});
    dispatch({type: "FETCH_MUNICIPAL_ARMS", payload: municipalityArray});
};

