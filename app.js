const userName = document.getElementById('username');
const result = document.getElementById('result');

function getUser() {
    let val = userName.value;
    if (val === '') {
        result.innerHTML = "<p>Please enter a username</p>";
        return;
    }

   const url = `https://api.github.com/users/${val}`;
   
//   result.innerHTML = "Loading...";
   fetch(url)
   .then(res => {
    if (!res.ok) {
      throw new Error("User not found");
    }
    return res.json();
  })
   .then(data =>{
    console.log(data);
    result.innerHTML = `
    <img src="${data.avatar_url}" width="100" />
    <h3>${data.name || "No Name"}</h3>
    <p>${data.bio || "No Bio"}</p>
    <p>Followers : ${data.followers} </p>
    <p>Following : ${data.following}</p>
    <p>Repos : ${data.public_repos}</p>
    `
   })
   .catch(err => {
    result.innerHTML = `<p>${err.message}</p>`;
  });
};
