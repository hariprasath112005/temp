function calculateBMI() {
    const weight = document.getElementById('weight').value;
    const height = document.getElementById('height').value / 100; // convert cm to m

    if (weight > 0 && height > 0) {
        const bmi = (weight / (height * height)).toFixed(1);
        let category = "";

        if (bmi < 18.5) category = "Underweight";
        else if (bmi < 24.9) category = "Normal weight";
        else if (bmi < 29.9) category = "Overweight";
        else category = "Obese";

        document.getElementById('bmi-result').innerHTML = 
            `Your BMI is <strong>${bmi}</strong> (${category})`;
    } else {
        document.getElementById('bmi-result').innerHTML = "Please enter valid values.";
    }
}