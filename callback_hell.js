function getUser(id, callback) {
    setTimeout(() => {
        console.log("User fetched");
        const user = {
            id: 1,
            username: "Aadhya"
        }
        callback(null, user)
    }, 1000)
}

function getProfile(username, callback) {
    setTimeout(() => {
        console.log("Profile fetched");
        const profile = {
            id: 1,
            username: "Aadhya",
            location: "India",  
            interest : ["coding", "reading", "traveling"]
        }
        callback(null, profile);
    }, 1000)
}

function getPosts(username, callback) {
    setTimeout(() => {
        console.log("Posts fetched");
        const posts = [ "post1", "post2", "post3" ];
        callback(null, posts);

    }, 1000)
}

getUser(10101, (error, user) => {
    if(error){
        console.log("Error fetching user");
    } else {
        getProfile(user.username, (error, profile) => {
            if(error){
                console.log("Error fetching profile");
            }
       else {
        getPosts(user.username, (error, posts) => {
        if(error){
             console.log("Error fetching posts");
                    }

                console.log("posts", posts);
                });
            }
        });
    }
});