const express = require('express')
const mongoose = require('mongoose')

const app = express()

mongoose.connect('mongodb+srv://21a91a05e9_db_user:pDQW8Y32W2Biv5Of@cluster0.cgse7zw.mongodb.net/?appName=Cluster0')
.then((res) => {
    console.log('Connected to DB')
})
.catch((err) => {
    console.log("Error While Connecting to MongoDB.")
})

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    age: Number
})

const User = mongoose.model("User", userSchema);

// User.insertMany([
//     {name:'Tony', email: 'tony@gmail.com', age: 25},
//     {name: 'Peter', email: 'peter@gmail.com', age: 22},
//     {name:'Bruce', email: 'bruce@gmail.com', age: 24}
// ])

// User.findById("69ba469207e5d6e750af5669")
// .then( (data) => {
//     console.log(data)
// })

// User.findOneAndUpdate({name:'Peter'}, {age: 26}, {new: true})
// .then((res) => {
//     console.log('updated Successfully')
// })

User.findOneAndDelete({name: 'eve'})
.then((res) => {
    console.log('deleted Successfully.')
})


const port = 8080
app.listen(port, () => {
    console.log(`Server listening to port ${port}`)
})