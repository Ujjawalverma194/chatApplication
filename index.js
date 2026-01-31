const express = require("express");
const methodOverride = require('method-override');
const app = express()
const path = require("path");
const mongoose = require("mongoose");
const Chats = require("./models/chats.js")
const ExpressError = require("./ExpressError.js")
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"))
mongoose.connect("mongodb://localhost:27017/FakeWhatsapp")
    .then((res) => {
        console.log("MongoDB Connected Successfully");

    }).catch((err) => {
        console.log("Failed To Connect to MongoDb");
    })

const PORT = 3000;
app.use(express.urlencoded({ extended: true }))
app.use(methodOverride('_method'));
app.get("/chats", async (req, res, next) => {
    try {
        let allchats = await Chats.find();
        // console.log(allchats);
        res.render("allchats.ejs", { allchats })
    } catch (err) {
        next(err)
    }
})
app.get("/chats/new", (req, res) => {
    // throw new ExpressError(404,"Page Not Found")
    res.render("newchat.ejs");
})
app.get("/", (req, res) => {
    res.send("home page");
})
app.post("/chats", async (req, res, next) => {
    try {
        let { from, To, msg } = req.body;
        let newchat = new Chats({
            from: from,
            To: To,
            Msg: msg,
            Created_at: new Date(),
            Updated_at: new Date()
        })
        await newchat.save()
        res.redirect("/chats")

    } catch (error) {
        next(error)
    }
})
function asyncWrap(fn) {
    return function (req, res, next) {
        fn(req, res, next).catch(err => next(err))
    }
}

// SHOW ROUTE 

app.get("/chats/:id", asyncWrap(async (req, res, next) => {
    let { id } = req.params;
    let chat = await Chats.findById(id);
    if (!chat) {
        next(new ExpressError(404, "Chat Not Found"));
    }
    res.render("show.ejs", { chat })

}))

app.get("/chats/:id/edit", asyncWrap(async (req, res, next) => {

    let { id } = req.params;
    // console.log(id)
    let chat = await Chats.findById(id)
    // console.log(chat)
    res.render("edit.ejs", { chat })

}))
app.put("/chats/:id", asyncWrap(async (req, res, next) => {
    let { id } = req.params;
    let newMsg = req.body.msg;
    let Updatedchat = await Chats.findByIdAndUpdate(id, { Msg: newMsg, Updated_at: new Date() }, { runValidators: true, new: true })
    console.log(Updatedchat)
    res.redirect("/chats")
}))
app.delete("/chats/:id",asyncWrap( async (req, res, next) => {
    
        let { id } = req.params;
        await Chats.findByIdAndDelete(id);
        res.redirect("/chats")
   
}))
const handleValidationError=(err)=>{
    console.log("This is a Validation Error");
    console.log(err.message);
    return err
}

app.use((err,req,res,next)=>{
    console.log(err.name);
    if(err.name=="ValidationError")
    {
        err=handleValidationError(err)
    }
    next(err);
})

// ERROR HANDLING MIDDLEWARE
app.use((err, req, res, next) => {
    let { status = 500, message = "Some Error Occured" } = err;
    res.status(status).send(message);
})
app.listen(PORT, () => {
    console.log("Server Started at PORT " + PORT);
})
