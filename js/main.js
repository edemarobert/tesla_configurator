const topBar = document.querySelector("#top-bar");
const exteriorColorSection = document.querySelector("#exterior-buttons");
const interiorColorSection = document.querySelector("#interior-buttons");
const exteriorImage = document.querySelector("#exterior-image");
const interiorImage = document.querySelector("#interior-image");
const wheelButtonsSection = document.querySelector('#wheel-buttons');
const performanceBtn = document.querySelector('#performance-btn');
const totalPriceElement = document.querySelector('#total-price');
const fullSelfDrivingCheckbox = document.querySelector('#full-self-driving-checkbox');
const accessoryCheckboxes = document.querySelectorAll('.accessory-form-checkbox');
const downPaymentElement = document.querySelector('#down-payment');
const monthlyPaymentElement = document.querySelector('#monthly-payment');


const basePrice = 52490;
let currentPrice = basePrice;



let selectedColor = 'Stealth Grey';
const selectedOptions = {
    'Perfomance Wheels' : 'false',
    'Performance Parckage' : 'false',
    'Full Self-Driving' : 'false'

};


const Pricing = {
    'Perfomance Wheels' : 2500,
    'Performance Parckage' : 5000,
    'Full Self-Driving' : 8500,
    'Accessories' : {
        'Center Console Trays' : 35,
        'Sunshade' : 105,
        'All-Weather interior Liners' : 225
    }
};


// Update total price in the ui
const  updateTotalPrice = () => {
    // Reset the current price to base price
    currentPrice = basePrice;


    if(selectedOptions['Perfomance Wheels']){
        currentPrice += Pricing['Perfomance Wheels']
    };

    
    if(selectedOptions['Performance Parckage']){
        currentPrice += Pricing['Performance Parckage']
    };


     if(selectedOptions['Full Self-Driving']){
        currentPrice += Pricing['Full Self-Driving']
    };


// Accessories checkboxes
    accessoryCheckboxes.forEach((checkbox) => {
        // Extract accessory label

        const accessoryLebel = checkbox
            .closest('label')
            .querySelector('span')
            .textContent.trim();

        const accessoryPrice = Pricing['Accessories'][accessoryLebel];

        // Add current price in the accessory is selected
        if (checkbox.checked) {
            currentPrice += accessoryPrice;
        }
        
    });


    // Update the total price in the ui
    totalPriceElement.textContent = `$${currentPrice.toLocaleString()}`;
    updatePaymentBreakdown();

};

// Update payment breakdown based on current price
const updatePaymentBreakdown = () => {
    // calculate down payment

    const downPayment = currentPrice * 0.1;
    downPaymentElement.textContent =  `$${downPayment.toLocaleString()}`;

//Calculate loan details (assuming 60-month loan and 3% intrest rate) 
const loanTermMonths = 60;
const intrestRate = 0.03;

const loanAmount = currentPrice - downPayment;
//  Monthly payment formula: P*(r(1+r)^n) / ((1+r)^n - 1)
const monthlyIntrestRate = intrestRate / 12;

const monthlyPayment = (loanAmount * (monthlyIntrestRate * Math.pow(1 + monthlyIntrestRate, loanTermMonths ))) / (Math.pow(1 + monthlyIntrestRate, loanTermMonths) - 1);

monthlyPaymentElement = `$${monthlyPayment.toLocaleString()}`;

};


// Handle Top Bar On Scroll
const handleScroll = () => {
    const atTop = window.scrollY === 0;
    topBar.classList.toggle("visible-bar", atTop);
    topBar.classList.toggle("hidden-bar", !atTop);
};


// Image Mapping
const exteriorImages = {
    'Stealth Grey' : './images/model-y-stealth-grey.jpg',
    'Pearl White'  : './images/model-y-pearl-white.jpg',
    'Deep Blue Metallic' : './images/model-y-deep-blue-metallic.jpg',
    'Solid Black' : './images/model-y-solid-black.jpg',
    'Ultra Red' : './images/model-y-ultra-red.jpg',
    'Quicksilver' : './images/model-y-quicksilver.jpg'
};

const interiorImages = {
    'Dark' : './images/model-y-interior-dark.jpg',
    'Light': './images/model-y-interior-light.jpg'
};

// Handle Color Selection

const handleColorButtonClick = (event) => {
    let button;


    if (event.target.tagName === "IMG") {
        button = event.target.closest('button');
    } else if(event.target.tagName === "BUTTON") {
        button = event.target;
    };
    if (button) {
        const buttons = event.currentTarget.querySelectorAll("button")
        buttons.forEach((btn) => btn.classList.remove("btn-selected"));
        button.classList.add("btn-selected");

        // Change exterior image 
        if(event.currentTarget === exteriorColorSection) {
          selectedColor = button.querySelector('img').alt;
          updateExteriorImage();        
        }

        // Change interior image
        if(event.currentTarget === interiorColorSection) {
            const color = button.querySelector('img').alt;
            interiorImage.src = interiorImages[color];
        }

    }

};
// Update exterior image based on color and wheels
const updateExteriorImage = () => {
    const performanceSuffix = selectedOptions['Perfomance Wheels'] ? '-performance' : '';
    const colorKey = selectedColor in exteriorImages ? selectedColor : 'Stealth Grey'
    exteriorImage.src = exteriorImages[colorKey].replace('.jpg', `${performanceSuffix}.jpg`);
};



// Wheel selection
const handleWheelButtonClick = (event) => {
    if(event.target.tagName === 'BUTTON') {
        const buttons = document.querySelectorAll('#wheel-buttons button');
        buttons.forEach((btn) => btn.classList.remove('bg-gray-700', 'text-white'));
      
        // Add selected styles to clicked button
        event.target.classList.add('bg-gray-700', 'text-white');

        // Change exterior image wheels
        selectedOptions['Perfomance Wheels'] = event.target.textContent.includes('Performance');
        updateExteriorImage();


        updateTotalPrice();

    }
};


// Performance package selection
const handlePerformanceButtonClick = () => {

    const isSelected = performanceBtn.classList.toggle('bg-gray-700');
    performanceBtn.classList.toggle('text-white');
    

    // Update selection options
    selectedOptions['Performance Parckage'] = isSelected; 

    updateTotalPrice();

};


//Full self driving selection
const fullSelfDrivingChange = () => {
    const isSelected = fullSelfDrivingCheckbox.checked;
    selectedOptions['Full Self-Driving'] = isSelected;
    updateTotalPrice();

};

// Handle accessory checkbox event listeners
accessoryCheckboxes.forEach((checkbox) => {
    checkbox.addEventListener('change', () => updateTotalPrice());
}); 

// Initial update total price
updateTotalPrice();

// Event Listener
window.addEventListener("scroll", () => requestAnimationFrame(handleScroll));
exteriorColorSection.addEventListener("click", handleColorButtonClick);
interiorColorSection.addEventListener("click", handleColorButtonClick);
wheelButtonsSection.addEventListener('click', handleWheelButtonClick);
performanceBtn.addEventListener('click', handlePerformanceButtonClick);
fullSelfDrivingCheckbox.addEventListener('change', fullSelfDrivingChange);
