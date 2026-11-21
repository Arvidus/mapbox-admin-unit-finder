import {fetchPageImageTitles} from '../api/wikipedia';

const FILE_PATH_BASE = 'https://commons.wikimedia.org/wiki/Special:FilePath/';
const THUMB_WIDTH = 50;

// Files whose names don't follow the usual "<Name>s vapen" pattern on the gallery pages.
// Order matters: "Upplands_Väsby" must be checked before "Uppland".
const SPECIAL_FILES = [
    {match: 'Halmstad', file: 'Halmstad_vapen.svg', name: 'Halmstad'},
    {match: 'Landskrona', file: 'Landskrona_vapen.svg', name: 'Landskrona'},
    {match: 'Upplands_Väsby', file: 'Upplands_Väsby_vapen.svg', name: 'Upplands Väsby'},
    {match: 'Skoevde', file: 'Skoevde_vapen.svg', name: 'Skövde'},
    {match: 'Uppland', file: 'Upplands_vapen.svg', name: 'Uppsala', unitType: 'County'},
];

// Unit names whose coat of arms is listed under another name.
const NAME_ALIASES = {
    'Skövde': 'Skövde',
    'Malung-Sälen': 'Malung',
};

const filePathUrl = (file) => `${FILE_PATH_BASE}${file}?width=${THUMB_WIDTH}`;

// Turns a gallery image title into a coat-of-arms entry, or null if the image isn't one.
const toArms = (imageTitle, unitType) => {
    const fileName = imageTitle.split('Fil:')[1] ?? '';

    const special = SPECIAL_FILES.find(c =>
        fileName.includes(c.match) && (!c.unitType || c.unitType === unitType));
    if (special) {
        return {url: filePathUrl(special.file), name: special.name, unitType};
    }

    const lowerTitle = imageTitle.toLowerCase();
    if (lowerTitle.includes('vapen') || lowerTitle.includes('arms')) {
        const file = imageTitle.replaceAll(' ', '_').replaceAll('Fil:', 'File:');
        const name = fileName.split('s ')[0].split(' v')[0].split(' m')[0];
        return {url: filePathUrl(file), name, unitType};
    }

    return null;
};

// Fetches every coat of arms listed on a Wikipedia gallery page.
export const fetchGalleryArms = async (galleryTitle, unitType) => {
    const imageTitles = await fetchPageImageTitles(galleryTitle);
    return imageTitles
        .map(title => toArms(title, unitType))
        .filter(Boolean);
};

// Returns the coat-of-arms entries in `armsList` that match `unitName`.
// Usually a single entry; "Uppsala" can match several, and the last one is displayed.
export const findMatchingArms = (armsList, unitName) => {
    const matches = [];
    if (!unitName) {
        return matches;
    }

    const urlFragment = unitName.replaceAll(' ', '_');
    const alias = NAME_ALIASES[unitName];

    for (const arms of armsList) {
        if (arms.url.includes(urlFragment) || (alias && arms.name === alias)) {
            matches.push(arms);
            break;
        }
        if (unitName === 'Uppsala' && arms.name === 'Uppsala') {
            matches.push(arms);
        }
    }

    return matches;
};
