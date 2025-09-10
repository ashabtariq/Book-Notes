import express from "express";
import axios from "axios";
import { dirname } from "path";
import { fileURLToPath } from "url";
import bodyParser from "body-parser";
import morgan from "morgan";
import pg from "pg";

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(morgan("combined"));
app.use(express.static("public"));

const db = new pg.Client({
  user: "postgres",
  host: "localhost",
  database: "books",
  password: "Mango@321",
  port: 5432,
});
db.connect();

app.get("/", async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM booksRead");
    res.render("index.ejs", { book: result.rows });
    console.log(result.rows)
  } catch (err) {
    console.log(err);
  }
});

app.post("/add", async (req, res) => {
    const bookTitle = req.body.title
    const bookIsbn = req.body.isbn
    const bookRating = req.body.rating
    const bookSummary = req.body.summary
    const dateRead = "9/5/2020"

    try{
        await db.query("INSERT INTO booksread (title,dateread,recommend,isbn,summary) VALUES ($1,$2,$3,$4,$5)",
            [bookTitle,dateRead,bookRating,bookIsbn,bookSummary])
            res.redirect("/")
    }
    catch(err){
        console.log(err)

    }
});

app.get("/new", (req, res) => {
  res.render("newBook.ejs");
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
