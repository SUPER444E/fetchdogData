const dog_api_URL = "https://dogapi.dog/api/v2/breeds";

const listElement = document.getElementById('dog-list');

const ID = 0;

async function fetchDogData(fetch_url) {
    try {
        const response = await fetch(fetch_url)
        console.log(response)
        
        //json parsing 
        const json_body = await response.json();
        console.log("Result Dog List :", json_body.data)

        // json_body.data.forEach(breed => {
        //     const li = document.createElement('li');
        //     li.textContent = breed.attributes.name;
        //     listElement.appendChild(li);
        // });

        


    } catch (error) {
        console.log('error :',error);

    }

}

async function fetchDogInfo(fetch_url, id) {
    try {
        const response = await fetch(fetch_url)
        const json_body = await response.json();

        const breed = json_body.data[id];
        console.log(breed);


    } catch (error) {
        console.log('error : ',error);
    }
}

async function fetchDogFactAndGroups () {
    try {
        const facts = 'https://dogapi.dog/api/v2/facts'
        const groups = 'https://dogapi.dog/api/v2/groups'

        const response = await fetch(facts);
        const fact_list = await response.json();
        console.log(fact_list);

        const response2 = await fetch(groups);
        const group_data = await response2.json();
        console.log(group_data);

    } catch (error) {
        console.log('error :', error);
    }
}


fetchDogData(dog_api_URL);
fetchDogInfo(dog_api_URL,0);
fetchDogFactAndGroups();