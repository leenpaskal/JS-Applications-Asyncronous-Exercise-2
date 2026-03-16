function getInfo() {
    const input = document.getElementById("stopId");
    const url = `http://localhost:3030/jsonstore/bus/businfo/${input.value}`;
    const stopNameDiv = document.getElementById("stopName");
    const ulEl = document.getElementById("buses");

    fetch(url)
        .then(result => {
            if(!result.ok){
                throw new Error ("Error");
            }
            return result.json()
        })
        .then(data => {
            
            let busesText = [];

            stopNameDiv.textContent = data.name;

            for(let [bus,time] of Object.entries(data.buses)){

                busesText.push(`<li>Bus ${bus} arrives in ${time} minutes</li>`);
                
            }
            
            ulEl.innerHTML = busesText.join("\n");
            
        })
        .catch(err => {
            console.log(err);
            stopNameDiv.textContent = "Error"
            ulEl.innerHTML="";
        })


}