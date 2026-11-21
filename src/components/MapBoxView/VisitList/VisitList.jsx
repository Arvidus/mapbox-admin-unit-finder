import {useSelector} from 'react-redux';

import './VisitList.styles.css';

const SECTIONS = [
    {title: 'Provinces', key: 'provinces'},
    {title: 'Counties', key: 'counties'},
    {title: 'Municipalities', key: 'municipalities'},
];

const VisitList = () => {
    const visits = useSelector(state => state.visits);

    return (
        <div className="visitList">
            {SECTIONS.map(({title, key}) => (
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
