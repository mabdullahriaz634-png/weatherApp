let selectBox = document.querySelector(".select-box");
let smallBox = document.querySelector(".small-box");
weather()
async function weather() {
    try {
        let city = await fetch("https://gist.githubusercontent.com/immujahidkhan/014fb1629ddc931e6f6d4a3a4d31abaa/raw/8f5cc4f88b9dc4efc5058c5354b9f955e4bda16f/cities.json")
        let cityData = await city.json()

        cityData.forEach((ele, idx) => {

            selectBox.innerHTML +=
                `
            <option class="optn-value"  value="${ele.name}">${ele.name}</option>            
            `
        })

        selectBox.selectedIndex = 0
        GetWeather(cityData[0].name)

    }
    catch (error) {
        console.log(error);
    }
    finally {
        console.log("Promise Complete");
    }
}


selectBox.addEventListener("change", (e) => {
    let optnValue = e.target.value
    // console.log(optnValue);
    // argument
    GetWeather(optnValue)

})
async function GetWeather(abdullah) { // parameter   
    try {
        let getCity = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${abdullah}&appid=f65e32faa80c40a876bd4112cd36e525`)
        let data = await getCity.json()
        console.log(data);
        // Fahrenheit → Celsius: Formule
        // (100−32)×5/9=37.78°C
        // let temperature = ((data.main.temp - 32) * 5) / 9

        // Here’s the Kelvin → Celsius formula:
        // °C=K−273.15
        let temperature = data.main.temp - 273.15

        console.log(temperature);
        
        let img = data.weather[0].icon
        let icon_image = `https://openweathermap.org/img/wn/${img}@2x.png`
        
        smallBox.innerHTML =
        `
            <h1 class="cityname">Weather ${data.name}</h1>                 
            <h1 class="cityname">${temperature.toFixed(2)} C</h1>
        
            <div class="img-box">
                <img class="jungle-img" src=${icon_image} alt="">
            </div>
                
            <p class="clear"> ${data.weather[0].description}</p>
            <h3 class="wind">Wind Speed:${data.wind.speed} km/h</h3>
        `

    }
    catch (error) {
        console.log(error);
    }
    finally {
        console.log("Promose complete");
    }
}

