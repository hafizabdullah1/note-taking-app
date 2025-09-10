import express from "express";
import fs from "fs";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");
app.set("views", "./views");

// Get all notes
app.get("/", (req, res) => {
  fs.readdir("./notes", (err, files) => {
    if (err) return res.send("Unable to scan directory");
    res.render("index", { notes: files });
  });
});

// Get a specific note
app.get("/note/:filename", (req, res) => {
  const filename = req.params.filename;
  fs.readFile(`./notes/${filename}`, "utf8", (err, data) => {
    if (err) return res.send("Error reading file");
    res.render("note", { filename, content: data });
  });
});

// Create a new note
app.post("/note", (req, res) => {
  const { title, note } = req.body;
  fs.writeFile(`./notes/${title.split(" ").join("").toLowerCase()}.txt`, note, (err) => {
    if (err) return res.send("Error saving note");
    res.redirect("/");
  });
});




const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
