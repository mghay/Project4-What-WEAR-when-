// Arrays containing different clothing options
const coldTops = ["Oversized sweater", "Knit cardigan", "Long sleeve top"];
const warmTops = ["Baby tee", "Light sweater", "Blouse"];
const hotTops = ["Tank top", "Tube top", "Crop top"];

const classBottoms = ["Leggings", "Jeans", "Sweatpants"];
const goingOutBottoms = ["Mini skirt", "Leather pants", "Flared jeans"];
const casualBottoms = ["Mom jeans", "Linen pants", "Denim shorts"];
const formalBottoms = ["Satin skirt", "Dress pants", "Tailored trousers"];

const coldShoes = ["Uggs", "Black boots", "Sneakers"];
const warmShoes = ["White sneakers", "Ballet flats", "Adidas Sambas"];
const hotShoes = ["Sandals", "Slides", "White sneakers"];
const formalShoes = ["Heels", "Dressy flats"];

const trendyAccessories = ["Gold jewelry", "Mini handbag", "Statement earrings"];
const comfyAccessories = ["Tote bag", "Claw clip", "Baseball cap"];
const casualAccessories = ["Silver hoops", "Shoulder bag", "Sunglasses"];

// Function that returns a random item from an array
function randomItem(array) {
    const randomIndex = Math.floor(Math.random() * array.length);
    return array[randomIndex];
}

// Function that generates and displays an outfit
function generateOutfit() {

    // Get the user's selections from the HTML
    const name = document.getElementById("name").value;
    const occasion = document.getElementById("occasion").value;
    const weather = document.getElementById("weather").value;
    const style = document.getElementById("style").value;

    let top;
    let bottom;
    let shoes;
    let accessory;

    // Choose a top and shoes based on weather
    if (weather === "cold") {
        top = randomItem(coldTops);
        shoes = randomItem(coldShoes);
    } else if (weather === "warm") {
        top = randomItem(warmTops);
        shoes = randomItem(warmShoes);
    } else {
        top = randomItem(hotTops);
        shoes = randomItem(hotShoes);
    }

    // Choose bottoms based on the occasion
    if (occasion === "class") {
        bottom = randomItem(classBottoms);
    } else if (occasion === "goingout") {
        bottom = randomItem(goingOutBottoms);
    } else if (occasion === "formal") {
        bottom = randomItem(formalBottoms);
        top = "Dressy blouse";
        shoes = randomItem(formalShoes);
    } else {
        bottom = randomItem(casualBottoms);
    }

    // Choose accessories based on style
    if (style === "trendy") {
        accessory = randomItem(trendyAccessories);
    } else if (style === "comfy") {
        accessory = randomItem(comfyAccessories);
    } else {
        accessory = randomItem(casualAccessories);
    }

    // Display the outfit on the website
    const result = document.getElementById("result");

    result.innerHTML = `
        <h2 id="outfit-title">Your Outfit ♡</h2>
        <p>👚 Top: ${top}</p>
        <p>👖 Bottom: ${bottom}</p>
        <p>👟 Shoes: ${shoes}</p>
        <p>👜 Accessory: ${accessory}</p>
    `;

    // Personalize the outfit using the user's name
    if (name !== "") {
        document.getElementById("outfit-title").textContent =
            name + "'s Outfit ♡";
    }
}

// Function that resets the website
function resetOutfit() {
    document.getElementById("name").value = "";
    document.getElementById("occasion").value = "class";
    document.getElementById("weather").value = "cold";
    document.getElementById("style").value = "trendy";

    document.getElementById("result").textContent =
        "Your perfect outfit awaits!";
}