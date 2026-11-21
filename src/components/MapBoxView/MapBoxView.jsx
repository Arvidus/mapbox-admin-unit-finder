import {useEffect} from 'react';
import Map from 'react-map-gl/mapbox';
import {useDispatch} from 'react-redux';

import {getGeoData} from '../../redux/actions/index.actions';
import {getArms} from '../../redux/actions/firstGets.actions';

import './MapBoxViewStyle.styles.css';
import InfoPopup from './InfoPopup/InfoPopup.component';
import VisitList from './VisitList/VisitList.component';

const START = {latitude: 59.3329927, longitude: 17.9811692};

const MapBoxViewComponent = () => {
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(getArms());
        dispatch(getGeoData(START.latitude, START.longitude));
    }, [dispatch]);

    const setMapCoordinates = (evt) => {
        dispatch(getGeoData(evt.lngLat.lat, evt.lngLat.lng));
    };

    return (
        <div className="mapBoxView">
            <VisitList/>
            <Map
                mapboxAccessToken={import.meta.env.VITE_MAPBOX_ACCESS_TOKEN}
                mapStyle="mapbox://styles/mapbox/streets-v11"
                initialViewState={{...START, zoom: 11}}
                onClick={setMapCoordinates}
                style={{height: '100vh', width: '100%'}}
            >
                <InfoPopup/>
            </Map>
        </div>
    );
};

export default MapBoxViewComponent;
