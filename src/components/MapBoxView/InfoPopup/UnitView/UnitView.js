import React from 'react';

import {connect} from 'react-redux';

const UnitView = ({counties, municipalities, provinces, units}) => {

    const getUnits = (unitArray, unitType) => {

        let unitUrl;
        for (let i = 0; i < unitArray.length; i++) {
            if (unitArray[i].includes(unitType.split(' ').join('_'))) {
                unitUrl = unitArray[i];
                break;
            }  else if (unitArray[i].includes("Upplands_vapen")) {
                unitUrl = unitArray[i];
            } else if (unitArray[i].includes("Skoevde") && !unitType.includes("Malung")) {
                console.log(unitArray[i]);
                unitUrl = unitArray[i];
            } else if (unitArray[i].includes("Malung")) {
                unitUrl = unitArray[i];
            }
        }
        console.log(unitUrl);
        return <img alt={unitType} src={unitUrl}/>
    };

    return (
        <div>
            <div>
                {getUnits(provinces, units.province)}
                {" " + units.province}
            </div>
            <div>
                {getUnits(counties, units.county)}
                {" " + units.county}
            </div>
            <div>
                {getUnits(municipalities, units.municipality)}
                {" " + units.municipality}
            </div>
        </div>
    )
};

const mapStateToProps = (state) => {
    return {
        provinces: state.provinces,
        counties: state.counties,
        municipalities: state.municipalities,
        units: state.units
    }
};

export default connect(mapStateToProps)(UnitView);