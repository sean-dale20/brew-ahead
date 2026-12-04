import { getEarliestPickup, dateToTimeString } from "./prep";








function Checkout(){

    const prepMinutes = 30;
    const earliest = getEarliestPickup(prepMinutes);
    const minTime = dateToTimeString(earliest);

    return(
        <div>
            <p>Earliest pickup: {minTime}</p>
        </div>
    )
}

export default Checkout;