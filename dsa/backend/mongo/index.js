
const mongoose = require("mongoose");

//connection stablish
main()
.then(() => {
    console.log("connection successful");
})
.catch((err) => console.log(err));

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/test");
}

//** schema => blueprint of db or collection
const userSchema =   new mongoose.Schema({
    name: String,
    email: String,
    age: Number,
});

//**models 
const User = mongoose.model("User", userSchema);//collection(User) create
//or
//const Employee = mongoose.model("Employee", userSchema);//collection(Employee) create 

//**insert */
const User1 = new User({
    name: "John Doe",
    email: "john.doe@example.com",
    age: 30
});
await User1.save();
console.log("User saved:", User1);