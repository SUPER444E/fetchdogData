const dog_api_URL = "https://dogapi.dog/api/v2/breeds";

const selectElement = document.getElementById('breed-select');
const ID = 0;

async function fetchDogData(fetch_url) {
    try {
        const response = await fetch(fetch_url)
        if (!response.ok) throw new Error("failed to fetch details")
        console.log(response)
        
        //json parsing 
        const json_body = await response.json();
        console.log("Result Dog List :", json_body.data) // console log check

        
        json_body.data.forEach(breed => {
            const option = document.createElement('option');
            option.value = breed.id; // breed uuid as value
            option.textContent = breed.attributes.name;
            selectElement.appendChild(option);
        });

    } catch (error) {
        console.error('error :',error);

    }

}
// Event listener for dropdown change
selectElement.addEventListener('change', (event) => {
    const selectedId = event.target.value;
    if (selectedId) {
        fetchDogInfo(selectedId);
    }
});

async function fetchDogInfo(uuid) {
    try {
        const detailsContainer = document.getElementById('details-container');

        const response = await fetch(`${dog_api_URL}/${uuid}`);
        if (!response.ok) throw new Error("failed to fetch details")

        const json_body = await response.json();
        const breed = json_body.data.attributes;
        const breed_id = json_body.data.id;
        
        detailsContainer.innerHTML = `
            <h3>${breed.name}</h3>
            <ul>
                <li><strong>UUID:</strong> ${breed_id}</li>
                <li><strong>Description:</strong> ${breed.description}</li>
                <li><strong>Life Expectancy:</strong> ${breed.life.min} - ${breed.life.max} years</li>
                <li><strong>Male Weight:</strong> ${breed.male_weight.min} - ${breed.male_weight.max} kg</li>
                <li><strong>Female Weight:</strong> ${breed.female_weight.min} - ${breed.female_weight.max} kg</li>
                <li><strong>Hypoallergenic:</strong> ${breed.hypoallergenic ? "Yes" : "No"}</li>
            </ul>
        `;

    } catch (error) {
        console.error('error : ',error);
    }
}

async function fetchDogFactAndGroups () {
    const factContainer = document.getElementById('fact-container');
    const groupContainer = document.getElementById('group-container');
    try {
        const facts = 'https://dogapi.dog/api/v2/facts'
        const groups = 'https://dogapi.dog/api/v2/groups'

        const response = await fetch(facts);
        if (!response.ok) throw new Error("failed to fetch facts")
        const fact_list = await response.json();
        const dogFact = fact_list.data[0].attributes.body;
        // display the fact in the HTML
        factContainer.textContent = dogFact;

        const response2 = await fetch(groups);
        if (!response2.ok) throw new Error("failed to fetch groups")
        const group_data = await response2.json();

        group_data.data.forEach(group => {
            const li = document.createElement('li');
            li.textContent = group.attributes.name;
            groupContainer.appendChild(li);
        });
        


    } catch (error) {
        console.error('error :', error);
    }
}


fetchDogData(dog_api_URL);
fetchDogFactAndGroups();