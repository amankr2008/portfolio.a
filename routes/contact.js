const express = require("express");
const fs = require("fs");

const router = express.Router();

router.post("/", (req, res) => {

    const { name, email, message } = req.body;

    const newMessage = {
        id: Date.now(),
        name,
        email,
        message
    };

    let data = [];

    if (fs.existsSync("./messages/contacts.json")) {
        data = JSON.parse(
            fs.readFileSync("./messages/contacts.json")
        );
    }

    data.push(newMessage);

    fs.writeFileSync(
        "./messages/contacts.json",
        JSON.stringify(data, null, 2)
    );

    res.json({
        success: true,
        message: "Message Saved"
    });

});

module.exports = router;