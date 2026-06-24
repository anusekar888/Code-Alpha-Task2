
async function createPost(){

    const username =
    document.getElementById("username").value;

    const content =
    document.getElementById("content").value;

    await fetch("/posts",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            username,
            content
        })
    });

    document.getElementById("content").value = "";

    loadPosts();
}

async function loadPosts(){

    const response =
    await fetch("/posts");

    const posts =
    await response.json();

    let output = "";

    posts.reverse().forEach(post => {

        output += `
        <div class="post">
            <h3>${post.username}</h3>
            <p>${post.content}</p>

            <button onclick="likePost(${post.id})">
                Like (${post.likes})
            </button>
        </div>
        `;
    });

    document.getElementById("posts").innerHTML =
    output;
}

async function likePost(id){

    await fetch("/like/" + id,{
        method:"PUT"
    });

    loadPosts();
}

loadPosts();
        