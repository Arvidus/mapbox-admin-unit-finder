import React from 'react';

import {connect} from 'react-redux';

import './UnitViewStyle.css';

const UnitView = ({counties, municipalities, provinces, units}) => {

    const getUnits = (unitArray, unitType) => {

        let unitUrl;

        console.log(unitType);

        if (unitType) {
            for (let itemUrl of unitArray) {
                if (itemUrl.includes(unitType.split(' ').join('_'))) {
                    unitUrl = itemUrl;
                    break;
                } else if (itemUrl.includes("Upplands_vapen")) {
                    unitUrl = itemUrl;
                } else if (itemUrl.includes("Skoevde") && !unitType.includes("Malung")) {
                    unitUrl = itemUrl;
                } else if (itemUrl.includes("Malung")) {
                    unitUrl = itemUrl;
                }
            }
            return <img alt={unitType} src={unitUrl}/>
        } else {
            return <div>Loading...</div>
        }

    };

    return (

        <div className={"unitView"}>
            <h3>Province</h3>
            <div>
                {getUnits(provinces, units.province)}
                <span>{" " + units.province}</span>
            </div>
            <h3>County</h3>
            <div>
                {getUnits(counties, units.county)}
                <span>{" " + units.county}</span>
            </div>
            <h3>Municipality</h3>
            <div>
                {getUnits(municipalities, units.municipality)}
                <span>{" " + units.municipality}</span>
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