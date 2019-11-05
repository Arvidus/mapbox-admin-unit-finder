import React, {useState, useEffect} from 'react';

import {connect} from 'react-redux';

import './UnitViewStyle.css';

const UnitView = ({counties, municipalities, provinces, units}) => {

    const [unitUrls, setUnitUrls] = useState({
        province: "",
        county: "",
        municipality: ""
    });

    useEffect(() => {
        getUnits(provinces, units.province, "province");
        getUnits(counties, units.county, "county");
        getUnits(municipalities, units.municipality, "municipality");
    }, [units]);


    const getUnits = (unitArray, unitType, unitTypeName) => {

        let unitUrl;

        console.log(unitType);

        if (unitType) {
            for (let i = 0; i < unitArray.length; i++) {
                if (unitArray[i].includes(unitType.split(' ').join('_'))) {
                    unitUrl = unitArray[i];
                    break;
                } else if (unitArray[i].includes("Upplands_vapen")) {
                    unitUrl = unitArray[i];
                } else if (unitArray[i].includes("Skoevde") && !unitType.includes("Malung")) {
                    unitUrl = unitArray[i];
                } else if (unitArray[i].includes("Malung")) {
                    unitUrl = unitArray[i];
                }
            }

            console.log(unitUrl);

            switch (unitTypeName) {
                case "province":
                    setUnitUrls(unitUrls => ({...unitUrls, province: unitUrl}));
                    console.log(unitUrl.province);
                    break;
                case "county":
                    setUnitUrls(unitUrls => ({...unitUrls, county: unitUrl}));
                    console.log(unitUrl.county);
                    break;
                case "municipality":
                    setUnitUrls(unitUrls => ({...unitUrls, municipality: unitUrl}));
                    console.log(unitUrl.municipality);
                    break;
                default:
                    break;
            }



            // return <img alt={unitType} src={unitUrl}/>
        } /*else {
            return <div>Loading...</div>
        }*/

    };

    return (

        <div className={"unitView"}>
            {unitUrls.province !== unitUrls.county ? <React.Fragment>
                <h3>Province</h3>
                <div>
                    {/*{getUnits(provinces, units.province)}*/}
                    <img alt={"province"} src={unitUrls.province}/>
                    <span>{" " + units.province}</span>
                </div>
            </React.Fragment> : null}
            {unitUrls.province !== unitUrls.county ? <h3>County</h3> : <h3>Province & County</h3>}
            <div>
                {/*{getUnits(counties, units.county)}*/}
                <img alt={"county"} src={unitUrls.county}/>
                <span>{" " + units.county}</span>
            </div>
            <h3>Municipality</h3>
            <div>
                {/*{getUnits(municipalities, units.municipality)}*/}
                <img alt={"municipality"} src={unitUrls.municipality}/>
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