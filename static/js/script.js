const cards = document.querySelectorAll(".card");

const formContainer = document.getElementById("form-container");

cards.forEach(card=>{

    card.addEventListener("click",async()=>{

        const disease=card.dataset.disease;

        const response=await fetch(`/forms/${disease}`);

        const html=await response.text();

        formContainer.innerHTML = html;

        if (disease === "kidney") {

            createKidneyForm();

        }

        if (disease === "liver") {

            createLiverForm();

        }

        if (disease === "lung") {

            createLungForm();

        }

        if (disease === "alzheimer") {

            createAlzheimerForm();

        }

        if (disease === "epileptic") {

            createEpilepticForm();

        }

        formContainer.scrollIntoView({

            behavior:"smooth"

        });

    });

});


const kidneyFields = [

"anemia",
"urinary_sediment_microscopy_results",
"family_history_of_chronic_kidney_disease",
"pus_cells_in_urine",
"diabetes_mellitus",
"appetite",
"cholesterol_level",
"smoking_status",
"red_blood_cells_in_urine",
"random_blood_glucose_level"

];



const liverOptions = {

    Comorb_Diabetes: [
        0,
        1
    ]

};


const liverFields = [

    "Triglycerides",
    "INR",
    "Sym_Fatigue",
    "ALT",
    "Sym_Dark_Urine",
    "Sym_Jaundice",
    "GGT",
    "AST",
    "Albumin",
    "Comorb_Diabetes"

];

const lungFields = [

    "pack_years",
    "crp_level",
    "xray_abnormal",
    "copd",
    "chronic_cough",
    "cigarettes_per_day",
    "fev1_x10",
    "family_history_cancer",
    "gender",
    "occupational_exposure"

];


const alzheimerFields = [

    "age",
    "genetic_risk_factor_apoe_ε4_allele",
    "family_history_of_alzheimer’s",
    "country",
    "dietary_habits",
    "bmi",
    "education_level",
    "air_pollution_exposure",
    "employment_status",
    "alcohol_consumption"

];

// const epilepticFields = [];

// for (let i = 1; i <= 178; i++) {

//     epilepticFields.push(`x${i}`);

// }


const epilepticFields = [

    "x160",
    "x157",
    "x44",
    "x31",
    "x45",
    "x12",
    "x105",
    "x3",
    "x85",
    "x13"

];


const kidneyOptions = {

    anemia: [
        0,
        1
    ],

    diabetes_mellitus: [
        0,
        1
    ],

    appetite: [
        0,
        1
    ],

    smoking_status: [
        0,
        1
    ]

};


function createKidneyForm() {

    const container = document.getElementById("dynamic-form");

    let html = "";

    kidneyFields.forEach(field => {

        if (kidneyOptions[field]) {

            html += `

            <div class="input-group">

                <label>${field.replaceAll("_"," ")}</label>

                <select name="${field}" required>

                    <option value="">Select</option>

                    ${kidneyOptions[field]
                        .map(option => `<option value="${option}">${option}</option>`)
                        .join("")}

                </select>

            </div>

            `;

        } else {

            html += `

            <div class="input-group">

                <label>${field.replaceAll("_"," ")}</label>

                <input
                    type="number"
                    name="${field}"
                    placeholder="${field.replaceAll("_"," ")}"
                    required
                >

            </div>

            `;

        }

    });

    html += `

    <button
        id="predict-btn"
        type="button"
        onclick="submitForm('/kidney/predict')">

        Predict

    </button>

    `;

    container.innerHTML = html;

}


function createLiverForm() {

    const container = document.getElementById("dynamic-form");

    let html = "";

    liverFields.forEach(field => {

        if (liverOptions[field]) {

            html += `

            <div class="input-group">

                <label>${field.replaceAll("_", " ")}</label>

                <select name="${field}" required>

                    <option value="">Select</option>

                    ${liverOptions[field]
                        .map(option => `<option value="${option}">${option}</option>`)
                        .join("")}

                </select>

            </div>

            `;

        } else {

            html += `

            <div class="input-group">

                <label>${field.replaceAll("_", " ")}</label>

                <input
                    type="number"
                    name="${field}"
                    placeholder="${field.replaceAll("_", " ")}"
                    required
                >

            </div>

            `;

        }

    });

    html += `

    <button
        id="predict-btn"
        type="button"
        onclick="submitForm('/liver/predict')">

        Predict

    </button>

    `;

    container.innerHTML = html;

}


function createLungForm() {

    const container = document.getElementById("dynamic-form");

    let html = "";

    lungFields.forEach(field => {

        html += `

        <div class="input-group">

            <label>${field.replaceAll("_"," ")}</label>

            <input
                type="number"
                name="${field}"
                placeholder="${field.replaceAll("_"," ")}"
                required
            >

        </div>

        `;

    });

    html += `

    <button
        id="predict-btn"
        type="button"
        onclick="submitForm('/lung/predict')">

        Predict

    </button>

    `;

    container.innerHTML = html;

}



const alzheimerOptions = {

    country: [
        "Argentina",
        "Australia",
        "Brazil",
        "Canada",
        "China",
        "France",
        "Germany",
        "India",
        "Italy",
        "Japan",
        "Mexico",
        "Norway",
        "Russia",
        "Saudi Arabia",
        "South Africa",
        "South Korea",
        "Spain",
        "Sweden",
        "UK",
        "USA"
    ],

    gender: [
        "Female",
        "Male"
    ],

    physical_activity_level: [
        "High",
        "Low",
        "Medium"
    ],

    smoking_status: [
        "Current",
        "Former",
        "Never"
    ],

    alcohol_consumption: [
        "Never",
        "Occasionally",
        "Regularly"
    ],

    diabetes: [
        "No",
        "Yes"
    ],

    hypertension: [
        "No",
        "Yes"
    ],

    cholesterol_level: [
        "High",
        "Normal"
    ],

    "family_history_of_alzheimer’s": [
        "No",
        "Yes"
    ],

    depression_level: [
        "High",
        "Low",
        "Medium"
    ],

    sleep_quality: [
        "Average",
        "Good",
        "Poor"
    ],

    dietary_habits: [
        "Average",
        "Healthy",
        "Unhealthy"
    ],

    air_pollution_exposure: [
        "High",
        "Low",
        "Medium"
    ],

    employment_status: [
        "Employed",
        "Retired",
        "Unemployed"
    ],

    marital_status: [
        "Married",
        "Single",
        "Widowed"
    ],

    "genetic_risk_factor_apoe_ε4_allele": [
        "No",
        "Yes"
    ],

    social_engagement_level: [
        "High",
        "Low",
        "Medium"
    ],

    income_level: [
        "High",
        "Low",
        "Medium"
    ],

    stress_levels: [
        "High",
        "Low",
        "Medium"
    ],

    urban_vs_rural_living: [
        "Rural",
        "Urban"
    ]

};



function createAlzheimerForm() {

    const container = document.getElementById("dynamic-form");

    let html = "";

    alzheimerFields.forEach(field => {

        if (alzheimerOptions[field]) {

            html += `

            <div class="input-group">

                <label>${field.replaceAll("_", " ")}</label>

                <select name="${field}" required>

                    <option value="">Select</option>

                    ${alzheimerOptions[field]
                        .map(option => `<option value="${option}">${option}</option>`)
                        .join("")}

                </select>

            </div>

            `;

        }

        else {

            html += `

            <div class="input-group">

                <label>${field.replaceAll("_", " ")}</label>

                <input
                    type="number"
                    name="${field}"
                    placeholder="${field.replaceAll("_", " ")}"
                    required
                >

            </div>

            `;

        }

    });

    html += `

    <button
        id="predict-btn"
        type="button"
        onclick="submitAlzheimerForm()">

        Predict

    </button>

    `;

    container.innerHTML = html;

}


function createEpilepticForm() {

    const container = document.getElementById("dynamic-form");

    let html = "";

    epilepticFields.forEach(field => {

        html += `

        <div class="input-group">

            <label>${field.toUpperCase()}</label>

            <input
                type="number"
                name="${field}"
                placeholder="${field.toUpperCase()}"
                required
            >

        </div>

        `;

    });

    html += `

    <button
        id="predict-btn"
        type="button"
        onclick="submitForm('/epileptic/predict')">

        Predict

    </button>

    `;

    container.innerHTML = html;

}



async function submitForm(endpoint) {

    const inputs = document.querySelectorAll(
        "#dynamic-form input, #dynamic-form select"
    );

    let data = {};

    inputs.forEach(input => {

        if (input.type === "number") {

            data[input.name] = Number(input.value);

        } else {

            data[input.name] = input.value;

        }

    });

    try {

        const response = await fetch(endpoint, {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(data)

        });

        const result = await response.json();

        if (!response.ok) {

            document.getElementById("prediction-result").innerHTML = `

                <div class="result-card">

                    <h3>Error</h3>

                    <pre>${JSON.stringify(result, null, 2)}</pre>

                </div>

            `;

            return;

        }

        document.getElementById("prediction-result").innerHTML = `

            <div class="result-card">

                <h3>Prediction Result</h3>

                <p>${result.result ?? result.prediction}</p>

            </div>

        `;

    }

    catch (error) {

        document.getElementById("prediction-result").innerHTML = `

            <div class="result-card">

                <h3>Error</h3>

                <p>${error}</p>

            </div>

        `;

    }

}


async function submitAlzheimerForm(){

    const inputs=document.querySelectorAll("#dynamic-form input, #dynamic-form select");

    let patient={};

    inputs.forEach(input=>{

        if(input.type==="number"){

            patient[input.name]=Number(input.value);

        }

        else{

            patient[input.name]=input.value;

        }

    });

    try{

        const response=await fetch("/alzheimer/predict",{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({
                data:patient
            })

        });

        const result=await response.json();

        document.getElementById("prediction-result").innerHTML=`

            <div class="result-card">

                <h3>Prediction Result</h3>

                <p>${result.prediction}</p>

            </div>

        `;

    }

    catch(error){

        document.getElementById("prediction-result").innerHTML=`

            <div class="result-card">

                <h3>Error</h3>

                <p>${error}</p>

            </div>

        `;

    }

}