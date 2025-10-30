// const express = require("express");
// const app = express();
// const cookieParser = require("cookie-parser");
// const expressSessions = require("express-session");
// const flash = require("connect-flash");
// const path = require("path");

// require("dotenv").config();

// const index = require("./routes/index");
// const UserRouter = require("./routes/UserRouter");
// const TransationsRouter = require("./routes/TransationsRouter");
// const myAccountsRouter = require("./routes/myAccountsRouter");

// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));
// app.use(express.static(path.join(__dirname, "public")));
// app.use(cookieParser());
// app.use(
//   expressSessions({
//     resave: false,
//     saveUninitialized: false,
//     secret: process.env.EXPRESS_SESSION_SECRET,
//   })
// );
// app.use(flash());
// app.set("view engine", "ejs");

// app.use("/", index);
// app.use("/users", UserRouter);
// app.use("/transactions", TransationsRouter);
// app.use("/myAccount", myAccountsRouter);

// app.listen(3000);
// app.js

// this is a new line added 
require("dotenv").config();

const express = require("express");
const app = express();
const cookieParser = require("cookie-parser");
const expressSessions = require("express-session");
const flash = require("connect-flash");
const path = require("path");
const mongoose = require("mongoose"); // 👈 1. Import Mongoose

//require("dotenv").config();

// 2. Import the database URI from your keys.js (MONGO_URI must be defined in .env)
const db = require("./config/keys").mongoURI; 

// 3. Mongoose Connection Logic
mongoose.connect(db, {
    // We removed 'useNewUrlParser' and 'useUnifiedTopology' as they are deprecated.
})
.then(() => {
    console.log('✅ MongoDB Connected Successfully!');
    
    // START SERVER ONLY AFTER DB CONNECTION IS CONFIRMED!
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
        console.log(`🚀 Server is running on http://0.0.0.0:${PORT}`);
    });

})
.catch(err => {
    // If this error shows, it means 'mongod.exe' is not running or the URI is wrong.
    console.error('❌ MongoDB Connection Error:', err.message);
});


const index = require("./routes/index");
const UserRouter = require("./routes/UserRouter");
const TransationsRouter = require("./routes/TransationsRouter");
const myAccountsRouter = require("./routes/myAccountsRouter");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.use(cookieParser());
app.use(
  expressSessions({
    resave: false,
    saveUninitialized: false,
    // Ensure this value has no spaces in the .env file
    secret: process.env.EXPRESS_SESSION_SECRET,
  })
);
app.use(flash());
app.set("view engine", "ejs");

app.use("/", index);
app.use("/users", UserRouter);
app.use("/transactions", TransationsRouter);
app.use("/myAccount", myAccountsRouter);

// Removed the old app.listen() call here as it's now inside the .then() block