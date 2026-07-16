const express = require("express");
const { handleGenerateNewShortULR,handleGetAnalitics} = require("../controllers/url");
const router = express.Router();

router.post("/", handleGenerateNewShortULR);

router.get("/analitics/:shortId",handleGetAnalitics);

module.exports = router;
