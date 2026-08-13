const mongoose = require("mongoose");

const todoSchema = new mongoose.Schema({
title: {
type: String,
required: true
},
description: {
type: String,
default: ""
},
completed: {
type: Boolean,
default: false
},

category: {
    type: String,
    default: "Sonstiges"
}
});

module.exports = mongoose.model("Todo", todoSchema);