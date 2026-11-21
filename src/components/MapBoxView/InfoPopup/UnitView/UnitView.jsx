import {useEffect, useMemo} from 'react';
import {useDispatch, useSelector} from 'react-redux';

import {setVisits} from '../../../../redux/actions/index.actions';

import './UnitViewStyle.styles.css';

// Returns every coat-of-arms entry in `unitArray` that matches `unitName`.
const findMatches = (unitArray, unitName) => {
    const matches = [];

    if (!unitName) {
        return matches;
    }

    for (let item of unitArray) {
        if (item.url.includes(unitName.split(' ').join('_'))) {
            matches.push(item);
            break;
        } else if (unitName === 'Skövde' && item.name === 'Skövde') {
            matches.push(item);
            break;
        } else if (unitName === 'Malung-Sälen' && item.name === 'Malung') {
            matches.push(item);
            break;
        } else if (unitName === 'Uppsala' && item.name === 'Uppsala') {
            matches.push(item);
        }
    }

    return matches;
};

const UnitImage = ({unitName, matches}) => {
    if (!unitName) {
        return <div>Loading...</div>;
    }
    const last = matches[matches.length - 1];
    return <img alt={unitName} src={last?.url}/>;
};

const UnitViewComponent = () => {
    const dispatch = useDispatch();
    const provinces = useSelector(state => state.provinces);
    const counties = useSelector(state => state.counties);
    const municipalities = useSelector(state => state.municipalities);
    const units = useSelector(state => state.units);

    const provinceMatches = useMemo(() => findMatches(provinces, units.province), [provinces, units.province]);
    const countyMatches = useMemo(() => findMatches(counties, units.county), [counties, units.county]);
    const municipalityMatches = useMemo(
        () => findMatches(municipalities, units.municipality),
        [municipalities, units.municipality]
    );

    // Record visited units after render (dispatching during render is not allowed in React 18+).
    useEffect(() => {
        [...provinceMatches, ...countyMatches, ...municipalityMatches]
            .forEach(item => dispatch(setVisits(item)));
    }, [dispatch, provinceMatches, countyMatches, municipalityMatches]);

    return (
        <div className="unitView">
            <h3>Province</h3>
            <div>
                <UnitImage unitName={units.province} matches={provinceMatches}/>
                <span>{' ' + units.province}</span>
            </div>
            <h3>County</h3>
            <div>
                <UnitImage unitName={units.county} matches={countyMatches}/>
                <span>{' ' + units.county}</span>
            </div>
            <h3>Municipality</h3>
            <div>
                <UnitImage unitName={units.municipality} matches={municipalityMatches}/>
                <span>{' ' + units.municipality}</span>
            </div>
        </div>
    );
};

export default UnitViewComponent;
