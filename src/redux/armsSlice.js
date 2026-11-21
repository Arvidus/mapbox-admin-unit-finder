import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';

import {fetchGalleryArms} from '../lib/arms';
import {emptyListsPerUnitType, UNIT_TYPES} from '../unitTypes';

// Fetches the coats of arms of all provinces, counties and municipalities.
export const fetchArms = createAsyncThunk('arms/fetch', async () => {
    const lists = await Promise.all(
        UNIT_TYPES.map(({galleryTitle, type}) => fetchGalleryArms(galleryTitle, type))
    );
    return Object.fromEntries(UNIT_TYPES.map(({key}, i) => [key, lists[i]]));
});

const armsSlice = createSlice({
    name: 'arms',
    initialState: emptyListsPerUnitType(),
    reducers: {},
    extraReducers: builder => {
        builder.addCase(fetchArms.fulfilled, (state, action) => action.payload);
    },
});

export default armsSlice.reducer;
