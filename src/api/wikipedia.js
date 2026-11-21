import axios from 'axios';

const wikipedia = axios.create({
    baseURL: 'https://sv.wikipedia.org/w/',
});

// Returns the titles of all images on a Swedish Wikipedia page, e.g. "Fil:Hallands vapen.svg".
export const fetchPageImageTitles = async (pageTitle) => {
    const {data} = await wikipedia.get('api.php', {
        params: {
            format: 'json',
            formatversion: 2,
            action: 'query',
            prop: 'images',
            titles: pageTitle,
            imlimit: 500,
            origin: '*',
        },
    });
    const images = data.query?.pages?.[0]?.images ?? [];
    return images.map(image => image.title);
};
