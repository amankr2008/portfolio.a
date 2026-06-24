const express = require("express");
const fs = require("fs");

const router = express.Router();

router.get("/", (req, res) => {

    const projects = JSON.parse(
        fs.readFileSync("./data/projects.json")
    );

    res.json(projects);

});

module.exports = router;