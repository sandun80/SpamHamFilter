async function checkSpam(){

    const message = document.getElementById("message").value;

    const resultDiv = document.getElementById("result");

    if(message.trim() === ""){
        resultDiv.innerHTML = "Please enter a message";
        resultDiv.style.color = "orange";
        return;
    }

    resultDiv.innerHTML = "Analyzing...";
    resultDiv.style.color = "white";

    try{

        const response = await fetch("/predict", {

            method: "POST",

            headers:{
                "Content-Type":"application/json"
            },

            body: JSON.stringify({
                message: message
            })
        });

        const result = await response.json();

        if(result.prediction === 1){

            resultDiv.innerHTML = "⚠️ Spam Message";
            resultDiv.style.color = "#ef4444";

        }else{

            resultDiv.innerHTML = "✅ Ham Message";
            resultDiv.style.color = "#22c55e";
        }

    }catch(error){

        resultDiv.innerHTML = "❌ Server Error";
        resultDiv.style.color = "red";
    }
}