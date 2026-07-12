const principal = document.querySelector('#loan-amount-input');
const interest = document.querySelector('#interest-rate-input');
const tenure = document.querySelector('#loan-tenure-input');
const calculate = document.querySelector('#calculate');
const emi = document.querySelector('#emi');
console.log(principal, interest, tenure);

function calculateEMI(){
    if (principal.value==="" || interest.value==="" || tenure.value==="") {
        alert('Please enter the values');
        return;
    }else{
        const p = principal.value;
        const r = interest.value / 1200;
        const n = tenure.value;
        const emiValue=(p * r * (r + 1) ** n) / ((1 + r) ** n - 1);
    // emi.value=emiValue.toFixed(2);
    emi.textContent = emiValue.toFixed(2);
    }    
}

calculate.addEventListener('click',calculateEMI);