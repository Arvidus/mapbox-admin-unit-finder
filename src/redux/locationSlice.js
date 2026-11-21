import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';

import {fetchCountrySubdivision} from '../api/geoNames';
import {parseAdminUnits} from '../lib/adminUnits';

// Looks up the county, municipality and province at {lat, lon}.
export const fetchLocation = createAsyncThunk('location/fetch', async ({lat, lon}, {rejectWithValue}) => {
    const data = await fetchCountrySubdivision(lat, lon);

    if (data.countryName !== 'Sweden') {
        alert('Please select coordinates within Swedish territory');
        return rejectWithValue('Outside Sweden');
    }

    return parseAdminUnits(data);
});

const locationSlice = createSlice({
    name: 'location',
    initialState: {
        coordinates: {},
        units: {},
    },
    reducers: {},
    extraReducers: builder => {
        builder
            // Move the popup right away; the unit names follow once the lookup finishes.
            .addCase(fetchLocation.pending, (state, action) => {
                state.coordinates = action.meta.arg;
            })
            .addCase(fetchLocation.fulfilled, (state, action) => {
                state.units = action.payload;
            });
    },
});

export default locationSlice.reducer;
