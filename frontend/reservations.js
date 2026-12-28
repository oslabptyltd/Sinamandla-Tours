let enquiryForm = document.getElementById("reservations-form")

if(enquiryForm){
    enquiryForm.addEventListener('submit', async function (event) {
        event.preventDefault();

        const form = event.target;
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        const payload = {
            name: data.name,
            surname: data.surname,
            phoneNumber: data.phone,
            email: data.email,
            package: data.package,
            date: data.date,
            numberOfTravelers: data.travelers,
            budget: data.budget,
            notes: data.notes
        }
        try{

            const response = await fetch('https://sinamandla-tours.onrender.com/enquiry', {
                method: 'POST',
                headers: {
                    'Content-Type' : 'application/json'
                },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                alert("Enquiry successfully sent");
                enquiryForm.reset();
            } else {
                const errorText = await response.text();
                console.log(response.status, errorText);
                alert("Error " + response.status + ": " + errorText);
            }

        }catch(error){
            console.log(`Could not send reservation email: ${error}`)
            alert("An error occured, please try again")
        }
            
    })
}