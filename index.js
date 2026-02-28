const express = require("express");
const app = express();
const port = 6767;

app.get("/test-api", (req, res) => {
    res.json({
        "message": "Halo Dunia!",
        "name": "Anjay",
    });
});

app.listen(port, () => {
    console.log(`Server berjalan di port ${port}`);
});