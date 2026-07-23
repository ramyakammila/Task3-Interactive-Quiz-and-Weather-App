const quizData = [
{
    question: "Which language is used to style web pages?",
    options: ["HTML", "CSS", "Python", "Java"],
    answer: 1
},
{
    question: "Which language is used to add interactivity to a webpage?",
    options: ["CSS", "HTML", "JavaScript", "SQL"],
    answer: 2
},
{
    question: "Which HTML tag is used to create a hyperlink?",
    options: ["<img>", "<a>", "<link>", "<p>"],
    answer: 1
},
{
    question: "Which CSS property changes text color?",
    options: ["font-size", "background", "color", "border"],
    answer: 2
},
{
    question: "What does API stand for?",
    options: [
        "Application Programming Interface",
        "Advanced Program Internet",
        "Application Process Integration",
        "Advanced Programming Input"
    ],
    answer: 0
}
];

let currentQuestion = 0;
let score = 0;

loadQuestion();

function loadQuestion(){

    document.getElementById("question").innerText =
    quizData[currentQuestion].question;

    document.getElementById("option0").innerText =
    quizData[currentQuestion].options[0];

    document.getElementById("option1").innerText =
    quizData[currentQuestion].options[1];

    document.getElementById("option2").innerText =
    quizData[currentQuestion].options[2];

    document.getElementById("option3").innerText =
    quizData[currentQuestion].options[3];

    document.querySelectorAll('input[name="answer"]').forEach(radio=>{
        radio.checked=false;
    });

}

document.getElementById("nextBtn").addEventListener("click",()=>{

    let selected=document.querySelector('input[name="answer"]:checked');

    if(selected==null){
        alert("Please select an answer.");
        return;
    }

    if(parseInt(selected.value)===quizData[currentQuestion].answer){
        score++;
    }

    currentQuestion++;

    if(currentQuestion<quizData.length){
        loadQuestion();
    }else{
        document.getElementById("quiz").innerHTML=
        "<h2>Quiz Completed!</h2><h3>Your Score: "
        +score+" / "+quizData.length+"</h3>";
    }

});

document.getElementById("weatherBtn").addEventListener("click",async()=>{

    const city=document.getElementById("city").value.trim();

    if(city===""){
        alert("Please enter a city name.");
        return;
    }

    try{

        const geo=await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`);

        const geoData=await geo.json();

        if(!geoData.results){
            alert("City not found.");
            return;
        }

        const lat=geoData.results[0].latitude;
        const lon=geoData.results[0].longitude;

        const weather=await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m`);

        const weatherData=await weather.json();

        document.getElementById("cityName").innerText=city;
        document.getElementById("temperature").innerText=
        weatherData.current.temperature_2m+" °C";

        document.getElementById("windspeed").innerText=
        weatherData.current.wind_speed_10m+" km/h";

        document.getElementById("weathercode").innerText=
        "Live Weather Loaded";

    }
    catch(error){
        alert("Unable to fetch weather data.");
    }

});