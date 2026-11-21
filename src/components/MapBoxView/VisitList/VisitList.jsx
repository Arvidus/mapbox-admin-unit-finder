import {useSelector} from 'react-redux';

import {UNIT_TYPES} from '../../../unitTypes';

import './VisitList.css';

// Coats of arms of every unit visited so far, grouped by unit type.
const VisitList = () => {
    const visits = useSelector(state => state.visits);

    return (
        <div className="visitList">
            {UNIT_TYPES.map(({key, title}) => (
                <div key={key}>
                    <h3>{title}</h3>
                    {visits[key].map(unit => (
                        <img key={unit.name} alt={unit.name} src={unit.url}/>
                    ))}
                </div>
            ))}
        </div>
    );
};

export default VisitList;
