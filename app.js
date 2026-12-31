var isNewYear = false; 
let fireworks; 
var TageDisplay = document.getElementById("Tage"); 
var StdDisplay = document.getElementById("Stunden");
var MinDisplay = document.getElementById("Minuten"); 
var SecDisplay = document.getElementById("Sekunden");  
var JahrDisplay = document.getElementById("year"); 


function Firework()
{
    var Partikel; 
    var intervall; 

    if (fireworks)
    {
        fireworks.stopAnimation(); 
    }

    if (!isNewYear)
    {
        Partikel = 100; 
        intervall = 1000; 
    }
    else 
    {
        Partikel = 200; 
        intervall = 200; 
    }

    fireworks = new FireworksOverlay
    ({
        colors: ['#FF0000', '#00FF00', '#0000FF', "#eeff00", "#ffffff", "#ff00ff"],
        particleCount: Partikel,
        interval: intervall, 
    });    

    fireworks.startAnimation(); 

    document.addEventListener("visibilitychange", () => 
    {
        if (!fireworks) return;
        
        if (document.visibilityState === "visible") 
        {
            fireworks.startAnimation(); 
        }
        else 
        {
            fireworks.stopAnimation(); 
        }
    });

}

var jahr = new Date().getFullYear();
var CountdownDate = new Date(jahr + 1, 0, 1).getTime();

let x = setInterval(function() {
    let now = new Date().getTime();
    let distance = CountdownDate - now;

    if (distance <= 0) 
    {
        jahr++;
        YearUpdate(jahr); 
        CountdownDate = new Date(jahr + 1, 0, 1).getTime();
        distance = CountdownDate - now; 
        isNewYear = true; 
        Firework(); 

        TageDisplay.style.display = "none"; 
        StdDisplay.style.display = "none";
        MinDisplay.style.display = "none";
        SecDisplay.style.display = "none";
        document.getElementById("newyear").style.display = "flex"; 

        setTimeout(() => 
        {
            isNewYear = false; 
            Firework(); 
            TageDisplay.style.display = "flex";
            StdDisplay.style.display = "flex";
            MinDisplay.style.display = "flex";
            SecDisplay.style.display = "flex";
            document.getElementById("newyear").style.display = "none";  
        }, 5 * 60 * 1000); 
    }

        let days = Math.floor(distance / (1000 * 60 * 60 * 24));
        let hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        let mins = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        let secs = Math.floor((distance % (1000 * 60)) / 1000);

        TageDisplay.innerHTML = days;
        StdDisplay.innerHTML = hours;
        MinDisplay.innerHTML = mins;
        SecDisplay.innerHTML = secs;
}, 1000);


function YearUpdate(jahr)
{
    JahrDisplay.innerHTML = "Silvester Countdown " + jahr; 
    document.title = "Silvester Countdown " + jahr; 
}   



Firework();  
YearUpdate(jahr); 