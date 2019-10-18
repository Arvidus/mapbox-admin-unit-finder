import React, {useEffect} from 'react';

import {connect} from 'react-redux';
import {getArms} from "../../../../actions/firstGets";
import {getGeoData} from "../../../../actions/actionIndex";

const UnitView = ({getArms, getGeoData, counties, municipalities, provinces, units, coordinates}) => {

    const getUnits = (unitArray, unitType) => {

        let unitUrl;
        for (let i = 0; i < unitArray.length; i++) {
            if (unitArray[i].includes(unitType.split(' ').join('_'))) {
                console.log(unitArray[i]);
                unitUrl = unitArray[i];
                break;
            } else if (unitArray[i].includes("Upplands_vapen")) {
                console.log(unitArray[i]);
                unitUrl = unitArray[i];
            } else if (unitArray[i].includes("Malung")) {
                console.log(unitArray[i]);
                unitUrl = unitArray[i];
            } else if (unitArray[i].includes("Skoevde")) {
                console.log(unitArray[i]);
                unitUrl = unitArray[i];
            }
        }
        return <img alt={unitType} src={unitUrl}/>
    };

    return (
        <div>
            <div>
                {getUnits(provinces, units.province)}
                {/*{getCounty(counties, units)}*/}
                {" " + units.province}
            </div>
            <div>
                {getUnits(counties, units.county)}
                {/*{getCounty(counties, units)}*/}
                {" " + units.county}
            </div>
            <div>
                {getUnits(municipalities, units.municipality)}
                {/*{getMunicipality(municipalities, units)}*/}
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
        coordinates: state.coordinates,
        units: state.units
    }
};

export default connect(mapStateToProps, {
    getArms,
    getGeoData
})(UnitView);