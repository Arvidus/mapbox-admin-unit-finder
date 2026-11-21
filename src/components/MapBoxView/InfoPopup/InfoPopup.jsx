import {useSelector} from 'react-redux';
import {Popup} from 'react-map-gl/mapbox';

import UnitView from './UnitView/UnitView.component';

import './InfoPopup.styles.css';

const InfoPopupComponent = () => {
    const coordinates = useSelector(state => state.coordinates);

    if (coordinates.lat === undefined || coordinates.lon === undefined) {
        return null;
    }

    return (
        <Popup
            className="infoPopup"
            longitude={coordinates.lon}
            latitude={coordinates.lat}
            closeButton={false}
            closeOnClick={false}
        >
            <UnitView/>
        </Popup>
    );
};

export default InfoPopupComponent;
