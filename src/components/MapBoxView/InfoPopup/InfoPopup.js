import React from 'react';
import {connect, useSelector} from 'react-redux';
import {Popup} from 'react-mapbox-gl';
import UnitView from "./UnitView/UnitView";

const InfoPopup = props => {

    const coordinates = useSelector(state => state.coordinates);

    return (
        <Popup coordinates={[coordinates.lon, coordinates.lat]}>
            <UnitView/>
        </Popup>
    );
};

export default connect(null)(InfoPopup);