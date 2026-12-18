var cardBg
function deletePost(index) {
    console.log(index);
    let allPosts = JSON.parse(localStorage.getItem("posts"))
    allPosts.splice(index, 1)
    localStorage.setItem("posts",JSON.stringify(allPosts))
    renderPost()
}
function editPost() {
    var card = event.target.parentNode.parentNode
    var title = card.children[1].children[0].children[0].children[0].innerText
    var desc = card.children[1].children[0].children[1].children[0].innerText
    document.getElementById("title").value = title
    document.getElementById("desc").value = desc
    card.remove()



}
function renderPost() {
    let allPosts = JSON.parse(localStorage.getItem("posts"))
    console.log(allPosts);
    postContainer.innerHTML = ""
    for (let i = allPosts.length - 1; i >= 0; i--) {
        console.log(allPosts[i]);

        postContainer.innerHTML += `
     <div class="card mt-2">
                    <div class="card-header bgColor text-light">
                        @blog
                    </div>
                    <div style="background-image:url(${allPosts[i].img})" class="card-body">
                        <figure>
                            <blockquote class="blockquote">
                                <p>${allPosts[i].title}</p>
                            </blockquote>
                            <figcaption class="blockquote-footer">
                                <em>${allPosts[i].desc}</em>
                            </figcaption>
                        </figure>
                        
                    </div>
                    <div class="ms-auto m-2">
                        <button class="btn bgColor text-light px-4" id="editBtn" onclick="editPost(${i})">Edit</button>
                        <button class="btn btn-danger" onclick="deletePost(${i})">Delete</button>
                    </div>
                </div>
     `
    }

}
renderPost()
function post() {
    console.log("post");
    var title = document.getElementById("title")
    var desc = document.getElementById("desc")
    postContainer = document.getElementById("postContainer")
    if (title.value.trim() && desc.value.trim()) {
        var allPosts = JSON.parse(localStorage.getItem("posts")) || []
        // if(localStorage.getItem("posts")){
        //     var allPosts = JSON.parse(localStorage.getItem("posts"))
        // }else{
        //     var allPosts = []
        // }
        var postObj = {
            title: title.value,
            desc: desc.value,
            img: cardBg
        }
        allPosts.push(postObj)
        localStorage.setItem("posts", JSON.stringify(allPosts))
        renderPost()
    } else {
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Title & description can't be empty",
        });
    }
    title.value = ""
    desc.value = ""
}

function selectImg(src) {
    cardBg = src

    var bgImg = document.getElementsByClassName("bgImg")
    for (var i = 0; i < bgImg.length; i++) {
        bgImg[i].className = "bgImg"
    }
    // event.target.className +=" selected"
    event.target.classList.add("selected")


}