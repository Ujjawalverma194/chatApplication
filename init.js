const mongoose = require("mongoose");
const Chats = require("./models/chats.js")

mongoose.connect(process.env.MONGO_URL)
    .then((res) => {
        console.log("MongoDB Connected Successfully");

    }).catch((err) => {
        console.log("Failed To Connect to MongoDb");
    })


const allChats = [
    {
        from: "Golu Verma",
        To: "Purvesh Gurjar",
        Msg: "Hi Hagra",
        Created_at: new Date(),
        Updated_at:new Date()
    },
    {
        from: "Golu Verma",
        To: "Diapnshu Gurjar",
        Msg: "Hi Batya",
        Created_at: new Date(),
        Updated_at:new Date()
    },
    {
        from: "Purvesh Gurjar",
        To: "Golu Verma",
        Msg: "Kya haal hai?",
        Created_at: new Date(),
        Updated_at:new Date()
    },
    {
        from: "Diapnshu Gurjar",
        To: "Golu Verma",
        Msg: "Kal milte hain",
        Created_at: new Date(),
        Updated_at:new Date()
    },
    {
        from: "Ankit Sharma",
        To: "Purvesh Gurjar",
        Msg: "Tu kaha hai?",
        Created_at:new Date(),
        Updated_at:new Date()
    },
    {
        from: "Ravi Jangid",
        To: "Diapnshu Gurjar",
        Msg: "Code bhej de",
        Created_at: new Date(),
        Updated_at:new Date()
    },
    {
        from: "Golu Verma",
        To: "Ravi Jangid",
        Msg: "Meeting kab hai?",
        Created_at: new Date(),
        Updated_at:new Date()
    },
    {
        from: "Purvesh Gurjar",
        To: "Ankit Sharma",
        Msg: "Main nikal gaya",
        Created_at: new Date(),
        Updated_at:new Date()
    },
    {
        from: "Diapnshu Gurjar",
        To: "Ankit Sharma",
        Msg: "Bhai phone utha",
        Created_at: new Date(),
        Updated_at:new Date()
    },
    {
        from: "Ankit Sharma",
        To: "Golu Verma",
        Msg: "Tera project ready hai?",
        Created_at: new Date(),
        Updated_at:new Date()
    }
]

Chats.insertMany(allChats);