const { globalError, ClientError } = require("shokhijakhon-error-handler")
const readFile = require("../utils/readFile")
const writeFile = require("../utils/writeFile")

module.exports = {
    async GET_POSTS(req, res) {
        try {
            let posts = await readFile("posts")
            return res.json(posts)
        } catch (err) {
            return globalError(err, res)
            
        }
    },
     async CREATE_POST(req, res) {
      let posts = await readFile("posts");
      let newPost = req.body;
      newPost = {
        id: posts.length? posts.at(-1).id + 1 : 1 ,...newPost, createdAt: new Date().toLocaleString(),
        userID: req.checkUser.id
      };
      posts.push(newPost)
      await writeFile("posts", posts)
            return res.status(201).json({ message: "Post created", status: 201});


     },
   async DELETE_POST(req, res) {
  try {
    let { id } = req.params;
    let posts = await readFile("posts");

    let findPost = posts.find((post) => post.id == id);
    if (!findPost) throw new ClientError("Post topilmadi", 404);

    if (findPost.userID != req.checkUser.id)
      throw new ClientError("Bu post sizniki emas, o‘chirolmaysiz!", 403);

    const filter = posts.filter((post) => post.id != id);
    await writeFile("posts", filter);

    return res.json({ message: "Post o'chirildi", status: 200 });
  } catch (err) {
    return globalError(err, res);
  }
},
async UPDATE_POST(req, res) {
    let { id } = req.params;
    let posts = await readFile("posts");
    let idx = posts.findIndex((post) => post.id == id);
    if(idx === -1) throw new ClientError('POst topilmadi', 404)
        if(posts[idx].userID != req.checkUser.id) throw new ClientError("Post sizniki emas !!!", 403);

    posts[idx] = {...posts[idx], ...req.body}
    await writeFile(posts, posts)
    res.json({message: "Post yangilandi", status :200})


},
async GET_MY_POST(req, res){
    let posts = await readFile("posts");
    let {id} = req.params;
    let myPost = posts.find((post)=> post.id == id) 
    if(!myPost) throw new ClientError("Bunday id li post yo'q")
    if(myPost.userID != req.checkUser.id) throw new ClientError("Sizda bunday post yo'q", 404);
    return res.json(myPost)

}

}