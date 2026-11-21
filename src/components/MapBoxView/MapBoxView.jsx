import {useEffect} from 'react';
import Map from 'react-map-gl/mapbox';
import {useDispatch} from 'react-redux';

import {fetchArms} from '../../redux/armsSlice';
import {fetchLocation} from '../../redux/locationSlice';
import InfoPopup from './InfoPopup/InfoPopup';
import VisitList from './VisitList/VisitList';

import './MapBoxView.css';

const START = {latitude: 59.3329927, longitude: 17.9811692};

const MapBoxView = () => {
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchArms());
        dispatch(fetchLocation({lat: START.latitude, lon: START.longitude}));
    }, [dispatch]);

    const handleMapClick = ({lngLat}) => {
        dispatch(fetchLocation({lat: lngLat.lat, lon: lngLat.lng}));
    };

    return (
        <div className="mapBoxView">
            <VisitList/>
            <Map
                mapboxAccessToken={import.meta.env.VITE_MAPBOX_ACCESS_TOKEN}
                mapStyle="mapbox://styles/mapbox/streets-v11"
                initialViewState={{...START, zoom: 11}}
                onClick={handleMapClick}
                style={{height: '100vh', width: '100%'}}
            >
                <InfoPopup/>
            </Map>
        </div>
    );
};

export default MapBoxView;
