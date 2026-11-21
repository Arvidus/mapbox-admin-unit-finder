import {useEffect, useMemo} from 'react';
import {useDispatch, useSelector} from 'react-redux';

import {findMatchingArms} from '../../../../lib/arms';
import {unitVisited} from '../../../../redux/visitsSlice';
import {UNIT_TYPES} from '../../../../unitTypes';

import './UnitView.css';

// Shows the coat of arms and name of the selected unit of one type, and records it as visited.
const UnitRow = ({unitType}) => {
    const dispatch = useDispatch();
    const armsList = useSelector(state => state.arms[unitType.key]);
    const unitName = useSelector(state => state.location.units[unitType.field]);

    const matches = useMemo(() => findMatchingArms(armsList, unitName), [armsList, unitName]);

    // Dispatch after render: dispatching during render is not allowed.
    useEffect(() => {
        matches.forEach(arms => dispatch(unitVisited(arms)));
    }, [dispatch, matches]);

    return (
        <>
            <h3>{unitType.type}</h3>
            <div>
                {unitName
                    ? <img alt={unitName} src={matches.at(-1)?.url}/>
                    : <div>Loading...</div>}
                <span>{unitName}</span>
            </div>
        </>
    );
};

const UnitView = () => (
    <div className="unitView">
        {UNIT_TYPES.map(unitType => <UnitRow key={unitType.key} unitType={unitType}/>)}
    </div>
);

export default UnitView;
