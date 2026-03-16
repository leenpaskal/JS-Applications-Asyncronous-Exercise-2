function attachEvents() {
    const LOC_URI = `http://localhost:3030/jsonstore/forecaster/locations/`;
    const TOD_URI = `http://localhost:3030/jsonstore/forecaster/today/`;
    const UPC_URI = `http://localhost:3030/jsonstore/forecaster/upcoming/`;
    const getWeatherButtonRef = document.getElementById("submit");
    const hiddenDiv = document.getElementById("forecast");
    const currentConditionsDiv = document.getElementById("current");
    const divUpcoming = document.getElementById("upcoming");

    const symbolsObject = {
        "Sunny": "&#x2600;",
        "Partly sunny": "&#x26C5;",
        "Overcast": "&#x2601;",
        "Rain": "&#x2614;",
        "Degrees": "&#176;",
    }
    
    getWeatherButtonRef.addEventListener("click", onClick);

    async function onClick(event){

        const inputRef = document.getElementById("location");
        const inputValue = inputRef.value.trim();

        hiddenDiv.style.display = "block";

        const locationData = await fetch(LOC_URI);
        const locationRes = await locationData.json();

        const result = locationRes.find( ref => ref.name === inputValue )

        const locationCode = result.code;
        
        const todayData = await fetch(TOD_URI+locationCode);
        const todayRes = await todayData.json();
        
        currentConditionsDiv.innerHTML += 
        `<div class="forecasts">
            <span class="condition symbol">${symbolsObject[todayRes.forecast.condition]}</span>
                <span class="condition">
                    <span class="forecast-data">${todayRes.name}</span>
                    <span class="forecast-data">${todayRes.forecast.low}${symbolsObject["Degrees"]}/${todayRes.forecast.high}${symbolsObject["Degrees"]}</span>
                    <span class="forecast-data">${todayRes.forecast.condition}</span>
                </span>
        </div>`

        const upcomingData = await fetch(UPC_URI+locationCode);
        const upcomingRes = await upcomingData.json();
        console.log(upcomingRes);

        divUpcoming.innerHTML +=
        `<div class="forecast-info">
            <span class="upcoming">
                <span class="symbol">${symbolsObject[upcomingRes.forecast[0].condition]}</span>
                <span class="forecast-data">${upcomingRes.forecast[0].low}${symbolsObject["Degrees"]}/${upcomingRes.forecast[0].high}${symbolsObject["Degrees"]}</span>
                <span class="forecast-data">${upcomingRes.forecast[0].condition}</span>
            </span>
            <span class="upcoming">
                <span class="symbol">${symbolsObject[upcomingRes.forecast[1].condition]}</span>
                <span class="forecast-data">${upcomingRes.forecast[1].low}${symbolsObject["Degrees"]}/${upcomingRes.forecast[1].high}${symbolsObject["Degrees"]}</span>
                <span class="forecast-data">${upcomingRes.forecast[1].condition}</span>
            </span>
            <span class="upcoming">
                <span class="symbol">${symbolsObject[upcomingRes.forecast[2].condition]}</span>
                <span class="forecast-data">${upcomingRes.forecast[2].low}${symbolsObject["Degrees"]}/${upcomingRes.forecast[2].high}${symbolsObject["Degrees"]}</span>
                <span class="forecast-data">${upcomingRes.forecast[2].condition}</span>
            </span>
        </div>`

    }
}

attachEvents();


