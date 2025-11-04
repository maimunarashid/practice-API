const loadPost = ()=>{
const url = "https://jsonplaceholder.typicode.com/posts";
fetch(url)
.then((res)=>res.json())
.then((data)=>{
// console.log(data);
displayPosts(data);
})
};

const displayPosts = (posts)=>{
const postContainer = document.getElementById("post-container");
postContainer.innerHTML = "";

posts.forEach(post=>{
console.log(post);

const li = document.createElement("li");
li.innerText = post.title;
console.log(li);
postContainer.appendChild(li);
})
}