// The three Swedish administrative levels the app works with.
//  type:         value of `unitType` on coat-of-arms entries
//  key:          key of the per-type lists in the `arms` and `visits` state
//  field:        key of the unit name in the `location.units` state
//  title:        heading for the list of visited units
//  galleryTitle: Swedish Wikipedia page listing that level's coats of arms
export const UNIT_TYPES = [
    {
        type: 'Province',
        key: 'provinces',
        field: 'province',
        title: 'Provinces',
        galleryTitle: 'Landskapsvapen_i_Sverige',
    },
    {
        type: 'County',
        key: 'counties',
        field: 'county',
        title: 'Counties',
        galleryTitle: 'Galleri_över_länsvapen_i_Sverige',
    },
    {
        type: 'Municipality',
        key: 'municipalities',
        field: 'municipality',
        title: 'Municipalities',
        galleryTitle: 'Kommunvapen_i_Sverige',
    },
];

export const UNIT_TYPE_BY_NAME = Object.fromEntries(UNIT_TYPES.map(unitType => [unitType.type, unitType]));

// {provinces: [], counties: [], municipalities: []}
export const emptyListsPerUnitType = () => Object.fromEntries(UNIT_TYPES.map(({key}) => [key, []]));
