const express = require("express");
const cors = require("cors")
const bodyParse = require("body-parser")
const {v4:uuid} = require("uuid");

const app = express();
const port =5001;

app.use(cors());
app.use(bodyParser.json());
let produtos=[];