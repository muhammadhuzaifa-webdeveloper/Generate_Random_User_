const userImg = document.querySelector("#userImg");
const userName = document.querySelector("#userName");
const userEmail = document.querySelector("#userEmail");
const userCountry = document.querySelector("#userCountry");
const btn = document.querySelector("#btn");
const statusText = document.querySelector("#statusText");

// Update UI
function updateUI(user) {
    userImg.style.opacity = 0;

    setTimeout(() => {
        userImg.src = user.picture.large;
        userName.innerText = `${user.name.first} ${user.name.last}`;
        userEmail.innerText = user.email;
        userCountry.innerText = user.location.country;

        userImg.style.opacity = 1;
    }, 300);
}

// Status handler
function setStatus(msg, loading = false) {
    statusText.innerText = msg;
    btn.disabled = loading;
}

// Fetch user
async function getRandomUser() {
    try {
        setStatus("Loading user...", true);

        const res = await fetch("https://randomuser.me/api/");
        if (!res.ok) throw new Error("Failed");

        const data = await res.json();
        const user = data.results[0];

        updateUI(user);

        setStatus("User loaded successfully");
    } catch (err) {
        setStatus("Something went wrong!");
        console.error(err);
    }
}

// Event
btn.addEventListener("click", getRandomUser);

// Initial load
getRandomUser();

// const userImg = document.querySelector("#userImg");
// const userName = document.querySelector("#userName");
// const userEmail = document.querySelector("#userEmail");
// const userCountry = document.querySelector("#userCountry");
// const btn = document.querySelector("#btn");
// const statusText = document.querySelector("#statusText");


// async function getRandomUser() {
//     try {
//         statusText.innerText = 'Loading user...';
//         btn.disabled = true;
//         const response = await fetch("https://randomuser.me/api/")
//         // console.log(response);
//         if (!response.ok) {
//             throw new Error("Failed to Fetch Data")
//         }
//         const data = await response.json();
//         const user = data.results[0];
//         userImg.src = user.picture.large;
//         userName.innerText = `${user.name.first} ${user.name.last}`
//         userEmail.innerText = user.email;
//         userCountry.innerText = user.location.country;

//         statusText.innerText = "User Loaded Successfully";
//         btn.disabled = false;
//     } catch (error) {
//         statusText.innerText = "Something wents Wrong. Try Worng"
//         btn.disabled = false;
//         console.log(error);
//     }
// };

// btn.addEventListener("click",getRandomUser)


// getRandomUser()