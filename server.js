const express = require("express");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.static("public"));

let posts = [];

app.get("/posts", (req, res) => {
    res.json(posts);
});

app.post("/posts", (req, res) => {
    const post = {
        id: Date.now(),
        username: req.body.username,
        content: req.body.content,
        likes: 0
    };

    posts.push(post);
    res.json(post);
});

app.put("/like/:id", (req, res) => {
    const post = posts.find(
        p => p.id == req.params.id
    );

    if(post){
        post.likes++;
    }

    res.json(post);
});

app.listen(5000, () => {
    console.log("Server Running on http://localhost:5000");
});
