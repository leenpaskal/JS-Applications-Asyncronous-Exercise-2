function attachEvents() {
    const POSTS_URI = `http://localhost:3030/jsonstore/blog/posts`;
    const COMMENTS_URI = `http://localhost:3030/jsonstore/blog/comments`;
    const loadPostBtnRef = document.getElementById("btnLoadPosts");
    loadPostBtnRef.addEventListener("click", onClick);
    const selectMenuRef = document.getElementById("posts");
    const viewPostBtnRef = document.getElementById("btnViewPost");
    viewPostBtnRef.addEventListener("click", onViewPost);
    
    const hTitle = document.getElementById("post-title");
    const pBody = document.getElementById("post-body");

    const ulList = document.getElementById("post-comments");

    async function onClick(e) {
        const data = await fetch(POSTS_URI);
        const res = await data.json();

        console.log(res);

        const objectKeys = Object.keys(res);

        objectKeys.forEach( key => {
            let optionItem = document.createElement("option");
            optionItem.textContent = res[key].title;
            optionItem.value = res[key].id

            selectMenuRef.appendChild(optionItem);
        })
    }

    async function onViewPost(event){
        ulList.innerHTML = ""

        const postsData = await fetch(POSTS_URI);
        const postsRes = await postsData.json();

        const commentsData = await fetch(COMMENTS_URI);
        const commentsRes = await commentsData.json();

        const postId = selectMenuRef.value;

        const currentPost = Object.values(postsRes).find( value => value.id === postId);
       
        hTitle.textContent = currentPost.title;
        pBody.textContent = currentPost.body;

        const currentComments = Object.values(commentsRes).filter( value => value.postId === postId);
        console.log(currentComments);
        currentComments.forEach( comment => {
            const liElement = document.createElement("li");
            liElement.textContent = comment.text;
            liElement.id = comment.id;
            ulList.appendChild(liElement);
        })
    }
}

attachEvents();