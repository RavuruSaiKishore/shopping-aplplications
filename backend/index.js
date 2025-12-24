const port = 8080;
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const multer = require("multer");
const path = require("path");
const cors = require("cors");
const { type } = require("os");
const { log } = require("console");



app.use(express.json());
app.use(cors());

// DataBase Connection with MongoDB
mongoose.connect("mongodb+srv://SaiKishoreRavuru:kishore_rev16@cluster0.oriru.mongodb.net/e-commerce");

//API creation

app.get("/", (req, res) =>{
    res.send("App is Running");
});


//Image Storage Engine
const storage = multer.diskStorage({
    destination : './upload/images',
    filename: (req, file, cb) =>{
        return cb(null, `${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`);
    }
});

const upload = multer({ storage : storage});


//Creating Upload Endpoint for images
app.use('/images', express.static('upload/images'));

app.post("/upload", upload.single('product'), (req, res) =>{
    res.json({
        success : 1,
        Image_url:`http://localhost:${port}/images/${req.file.filename}`
    })
});

// Schema for Creating Products


const Product = mongoose.model("product", {
    id:{
        type:Number,
        required: true,
    },
    name:{
        type: String,
        required: true,
    },
    image:{
        type: String,
        required: true,
    },
    category:{
        type: String,
        required: true,
    },
    new_price:{
        type: Number,
        required: true,
    },
    old_price:{
        type: Number,
        required: true,
    },
    date:{
        type: Date,
        default: Date.now,
    },
    available:{
        type: Boolean,
        default: true,
    }
});


app.post('/addproduct', async(req, res) =>{

    let products = await Product.find({});
    let id;

    // If there are products in the database, calculate the next id
    if(products.length > 0){
        let last_product = products[products.length - 1]; // Get the last product
        id = last_product.id + 1; // Increment the id of the last product
    }
    else{
        id = 1; // If no products exist, start with id = 1
    }
    const product = new Product({
        id: id,
        name: req.body.name,
        image: req.body.image,
        category: req.body.category,
        new_price: req.body.new_price,
        old_price: req.body.old_price,
    });
    console.log(product);
    await product.save();
    console.log("saved");
    res.json({
        success: true,
        name: req.body.name,
    })
})


//Creating API for deleting products
app.post('/removeproduct', async(req, res) =>{
    await Product.findOneAndDelete({id: req.body.id});
    console.log("Removed");
    res.json({
        success: true,
        name: req.body.name,
    });
})

// Creating API for getting all products
app.get('/allproducts', async(req, res) =>{
    let products = await Product.find({});
    console.log(products);
    res.send(products);
});


//Schema creating for the user model
const Users = mongoose.model('Users', {
    name:{
        type: String,
    },
    email:{
        type: String,
        unique: true,
    },
    password:{
        type: String,
    },
    cartData:{
        type: Object,
    },
    date:{
        type: Date,
        default:Date.now,
    }
}) ;


// Creatinng end point for the user
app.post("/signup", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Check for existing user
    const existingUser = await Users.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        error: "User already exists with this email",
      });
    }

    // Hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create new user
    const cart = {};
    for (let i = 0; i < 300; i++) {
      cart[i] = null; // Initialize cart with empty values
    }

    const user = new Users({
      name: username,
      email,
      password: hashedPassword,
      cartData: cart,
    });

    await user.save();

    const data = { user: { id: user.id } };
    const token = jwt.sign(data, "secret_ecom");

    res.json({
      success: true,
      token,
    });
  } catch (error) {
    console.error("Signup error:", error);
    res.status(500).json({
      success: false,
      error: "Server error. Please try again later.",
    });
  }
});



//creating endpoint for user login
const bcrypt = require("bcrypt");

app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if user exists
    const user = await Users.findOne({ email });
    if (!user) {
      return res.status(400).json({
        success: false,
        error: "No user found with this email",
      });
    }

    // Compare passwords
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(400).json({
        success: false,
        error: "Incorrect password",
      });
    }

    // Generate JWT token
    const data = {
      user: {
        id: user.id,
      },
    };
    const token = jwt.sign(data, "secret_ecom", { expiresIn: "1h" }); // Token expires in 1 hour

    res.json({
      success: true,
      token,
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({
      success: false,
      error: "Server error. Please try again later.",
    });
  }
});


//creating endpoint for newcollection data
app.get("/newcollection", async(req, res)=>{
    let products = await Product.find({});
    let newcollection = products.slice(1).slice(-8);
    console.log("NewCollectio Fetched");
    res.send(newcollection);
})




app.listen(port, (error)  =>{
    if(!error){
        console.log("Server Running On Port "+ port);
    }
    else{
        console.log("error "+error);
    }
});