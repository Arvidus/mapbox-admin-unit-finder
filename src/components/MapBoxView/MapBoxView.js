import React, {useEffect} from 'react';
import ReactMapboxGl, {Layer, Popup, Feature} from "react-mapbox-gl";
import {connect} from 'react-redux';
import {getGeoData} from "../../actions/actionIndex";

import './MapBoxViewStyle.css'

const MapBoxView = ({getGeoData, coordinates}) => {

    const Map = ReactMapboxGl({
        container: 'Map',
        accessToken: "pk.eyJ1IjoiYXJ2aWR1cyIsImEiOiJjamFyd3I4MWQ1NWZkMzNwN3BqeG1hNGo0In0.Wtk27hioiHrm2arH3L6uUw",
        classes: ["name"]
    });

    const getMapCoordinates = (map, evt) => {

        getGeoData(evt.lngLat.lat, evt.lngLat.lng);
        console.log(coordinates);
    };

    return (
        <div className={"mapBoxView"}>
            <Map
                style="mapbox://styles/mapbox/streets-v9"
                zoom={[11]}
                center={[17.9811692, 59.3329927]}
                onClick={getMapCoordinates}
                containerStyle={{
                    height: "100vh",
                    width: "100%"
                }}
            >
            </Map>
        </div>
    );
};

const mapStateToProps = (state) => {
    return {
        coordinates: state.coordinates
    }
};

export default connect(mapStateToProps, {
    getGeoData
})(MapBoxView);