// ===============================
// SocialSphere Frontend Script
// ===============================


// ===============================
// Check Login
// ===============================

const token = localStorage.getItem("token");

if (!token) {

    window.location.href = "login.html";

}


// Backend URL

const API = "http://localhost:5000/api";



// ===============================
// Load Posts
// ===============================

async function loadPosts(){

    try{

        const response = await fetch(`${API}/posts`);

        const posts = await response.json();


        const container = document.getElementById("posts");

        container.innerHTML="";


        posts.forEach(post=>{


            container.innerHTML += `

            <div class="post">


                <div class="post-header">

                    <img src="https://i.pravatar.cc/60">


                    <div>

                        <h4>
                        ${post.user?.name || "User"}
                        </h4>


                        <small class="time">
                        ${new Date(post.createdAt).toLocaleString()}
                        </small>


                    </div>

                </div>



                <div class="post-content">

                    ${post.content}

                </div>



                <div class="actions">


                    <button onclick="likePost('${post._id}')">

                    ❤️ Like (${post.likes.length})

                    </button>



                    <button onclick="commentPost('${post._id}')">

                    💬 Comment (${post.comments.length})

                    </button>



                    <button onclick="deletePost('${post._id}')">

                    🗑 Delete

                    </button>


                </div>



            </div>

            `;


        });



    }
    catch(error){

        console.log(error);

    }


}




// ===============================
// Create Post
// ===============================


async function addPost(){


    const input=document.getElementById("postInput");


    const content=input.value.trim();



    if(!content){

        alert("Write something!");

        return;

    }



    try{


        const response=await fetch(`${API}/posts`,{


            method:"POST",


            headers:{


                "Content-Type":"application/json",

                "Authorization":token


            },


            body:JSON.stringify({

                content

            })


        });



        const data=await response.json();



        if(response.ok){


            input.value="";


            loadPosts();


        }
        else{


            alert(data.message);


        }


    }
    catch(error){

        console.log(error);

    }


}



// ===============================
// Like Post
// ===============================


async function likePost(id){


    try{


        const response=await fetch(`${API}/posts/like/${id}`,{


            method:"PUT",


            headers:{


                "Authorization":token


            }


        });



        const data=await response.json();


        loadPosts();


    }
    catch(error){

        console.log(error);

    }


}




// ===============================
// Comment Post
// ===============================


async function commentPost(id){


    const text=prompt("Enter your comment");


    if(!text) return;



    try{


        const response=await fetch(`${API}/posts/comment/${id}`,{


            method:"POST",


            headers:{


                "Content-Type":"application/json",

                "Authorization":token


            },


            body:JSON.stringify({

                text

            })


        });



        loadPosts();



    }
    catch(error){

        console.log(error);

    }


}





// ===============================
// Delete Post
// ===============================


async function deletePost(id){


    const confirmDelete=confirm(
        "Delete this post?"
    );


    if(!confirmDelete) return;



    try{


        await fetch(`${API}/posts/${id}`,{


            method:"DELETE",


            headers:{


                "Authorization":token


            }


        });



        loadPosts();



    }
    catch(error){

        console.log(error);

    }


}





// ===============================
// Search Posts
// ===============================


const search=document.getElementById("search");


if(search){


    search.addEventListener("keyup",function(){


        const keyword=this.value.toLowerCase();


        const cards=document.querySelectorAll(".post");



        cards.forEach(card=>{


            if(card.innerText.toLowerCase().includes(keyword)){


                card.style.display="block";


            }
            else{


                card.style.display="none";


            }


        });


    });


}




// ===============================
// Logout
// ===============================


function logout(){


    localStorage.removeItem("token");

    localStorage.removeItem("user");


    window.location.href="login.html";


}




// ===============================
// Start Application
// ===============================


window.onload=function(){

    loadPosts();

};