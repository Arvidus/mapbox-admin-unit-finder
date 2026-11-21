import {Popup} from 'react-map-gl/mapbox';
import {useSelector} from 'react-redux';

import UnitView from './UnitView/UnitView';

import './InfoPopup.css';

const InfoPopup = () => {
    const {lat, lon} = useSelector(state => state.location.coordinates);

    if (lat === undefined || lon === undefined) {
        return null;
    }

    return (
        <Popup
            className="infoPopup"
            longitude={lon}
            latitude={lat}
            closeButton={false}
            closeOnClick={false}
        >
            <UnitView/>
        </Popup>
    );
};

export default InfoPopup;
