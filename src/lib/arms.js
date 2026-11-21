import wikipedia from "../../api/wikipedia.api";

const FILE_PATH_BASE = "https://commons.wikimedia.org/wiki/Special:FilePath/";
const THUMB_WIDTH = 50;

const ARMS_SOURCES = [
    {title: "Landskapsvapen_i_Sverige", unitType: "Province", actionType: "FETCH_PROVINCE_ARMS"},
    {title: "Galleri_över_länsvapen_i_Sverige", unitType: "County", actionType: "FETCH_COUNTY_ARMS"},
    {title: "Kommunvapen_i_Sverige", unitType: "Municipality", actionType: "FETCH_MUNICIPAL_ARMS"}
];

// Files whose names don't follow the usual "<Name>s vapen" pattern on the gallery pages.
// Order matters: "Upplands_Väsby" must be checked before "Uppland".
const SPECIAL_CASES = [
    {match: "Halmstad", file: "Halmstad_vapen.svg", name: "Halmstad"},
    {match: "Landskrona", file: "Landskrona_vapen.svg", name: "Landskrona"},
    {match: "Upplands_Väsby", file: "Upplands_Väsby_vapen.svg", name: "Upplands Väsby"},
    {match: "Skoevde", file: "Skoevde_vapen.svg", name: "Skövde"},
    {match: "Uppland", file: "Upplands_vapen.svg", name: "Uppsala", unitType: "County"}
];

const filePathUrl = (file) => `${FILE_PATH_BASE}${file}?width=${THUMB_WIDTH}`;

const fetchPageImages = (title) => wikipedia.get("api.php", {
    params: {
        format: "json",
        formatversion: 2,
        action: "query",
        prop: "images",
        titles: title,
        imlimit: 500,
        origin: "*"
    }
});

const toArms = (imageTitle, unitType) => {
    const fileName = imageTitle.split("Fil:")[1] ?? "";

    const special = SPECIAL_CASES.find(c =>
        fileName.includes(c.match) && (!c.unitType || c.unitType === unitType));
    if (special) {
        return {url: filePathUrl(special.file), name: special.name, unitType};
    }

    const lowerTitle = imageTitle.toLowerCase();
    if (lowerTitle.includes("vapen") || lowerTitle.includes("arms")) {
        const file = imageTitle.replaceAll(" ", "_").replaceAll("Fil:", "File:");
        const name = fileName.split("s ")[0].split(" v")[0].split(" m")[0];
        return {url: filePathUrl(file), name, unitType};
    }

    return null;
};

const buildArmsList = (response, unitType) => {
    const images = response.data.query?.pages?.[0]?.images ?? [];
    return images
        .map(image => toArms(image.title, unitType))
        .filter(Boolean);
};

export const getArms = () => async dispatch => {
    const responses = await Promise.all(ARMS_SOURCES.map(source => fetchPageImages(source.title)));

    ARMS_SOURCES.forEach((source, i) => {
        dispatch({type: source.actionType, payload: buildArmsList(responses[i], source.unitType)});
    });
};
