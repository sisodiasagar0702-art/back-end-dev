/*Practice Exercises
To reinforce your learning, try these exercises:
1. Create a route that accepts query parameters for filtering users by name.
2. Build a middleware that logs the response time for each request.
3. Create a contact form using EJS that submits data via POST.
4. Set up a custom 404 error page using EJS templates.
5. Create a photo gallery using static files and EJS to display images dynamically.
6. Build a simple blog with routes for listing posts, viewing individual posts, and creating new
posts.*/

//1️⃣ Route with Query Parameters (Filter Users)
const users = [
  { name: "Sagar" },
  { name: "Aman" },
  { name: "Rohit" }
];

app.get("/users", (req, res) => {
  const { name } = req.query;

  let filteredUsers = users;

  if (name) {
    filteredUsers = users.filter(user =>
      user.name.toLowerCase().includes(name.toLowerCase())
    );
  }

  res.json(filteredUsers);
});


//2️⃣ Middleware to Log Response Time
app.use((req, res, next) => {
  const start = Date.now();

  res.on("finish", () => {
    const end = Date.now();
    console.log(`${req.method} ${req.url} - ${end - start}ms`);
  });

  next();
});

//3️⃣ Contact Form Using EJS (POST)
app.get("/contact", (req, res) => {
  res.render("contact");
});

app.post("/contact", (req, res) => {
  const { name, email, message } = req.body;
  console.log(name, email, message);
  res.send("Form submitted successfully!");
});


//4️⃣ Custom 404 Error Page
app.use((req, res) => {
  res.status(404).render("404");
});         

//5️⃣ Photo Gallery with Static Files and EJS
app.get("/gallery", (req, res) => {
  const images = ["photo1.jpg", "photo2.jpg", "photo3.jpg"];
  res.render("gallery", { images });
});

//6️⃣ Simple Blog with Routes for Posts
let posts = [];
app.get("/posts", (req, res) => {
    res.render("posts", { posts });
});

app.get("/posts/:id", (req, res) => {
    const post = posts.find(p => p.id === parseInt(req.params.id));
    if (!post) return res.status(404).send("Post not found");
    res.render("post", { post });
});

app.post("/posts", (req, res) => {
    const { title, content } = req.body;
    const post = { id: posts.length + 1, title, content };
    posts.push(post);
    res.redirect("/posts");
});

//Note: Ensure you have the necessary EJS templates (contact.ejs, 404.ejs,
//  gallery.ejs, posts.ejs, post.ejs) and static files 
// for the photo gallery in place 
// for this code to work correctly.