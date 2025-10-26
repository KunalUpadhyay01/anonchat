const express = require("express")
const messageController = require('../middlewares/messageController')
const Router = express.Router();

Router.get("/messages/getAll",  messageController.getMessage)
Router.post("/messages/sendMessage", messageController.sendMessage)


module.exports = Router