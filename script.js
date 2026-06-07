const button = document.getElementById("getTimesBtn");
const input = document.getElementById("countryInput");

const errorMsg = document.getElementById("error");
const info = document.getElementById("info");

const fajr = document.getElementById("fajr");
const sunrise = document.getElementById("sunrise");
const dhuhr = document.getElementById("dhuhr");
const asr = document.getElementById("asr");
const maghrib = document.getElementById("maghrib");
const isha = document.getElementById("isha");

button.addEventListener("click", getPrayerTimes);

function getPrayerTimes() {

    const country = input.value.trim();

    if (country === "") {
        errorMsg.textContent = "Please enter a country name.";
        return;
    }

    errorMsg.textContent = "";

    const url = `https://api.aladhan.com/v1/timingsByCity?city=Beirut&country=${country}&method=2`;

    fetch(url)
        .then(response => response.json())
        .then(data => {

            if (data.code !== 200) {
                errorMsg.textContent = "Location not found.";
                return;
            }

            const timings = data.data.timings;

            fajr.textContent = timings.Fajr;
            sunrise.textContent = timings.Sunrise;
            dhuhr.textContent = timings.Dhuhr;
            asr.textContent = timings.Asr;
            maghrib.textContent = timings.Maghrib;
            isha.textContent = timings.Isha;

            const readableDate = data.data.date.readable;

            info.textContent = `Location: Beirut, ${country} | Date: ${readableDate}`;

        })
        .catch(error => {

            errorMsg.textContent = "Error fetching prayer times.";

            console.error(error);

        });
}