const express = require("express");
const router = express.Router();
const {
	searchNotes,
	deleteNote,
	updatenote,
	getOneNote,
	getAllNotes,
	createNotes,
    pinnedNotes
} = require ("../controller/noteController");

router.get("/getAllNotes", getAllNotes);
router.get("/getOneNote/:id", getOneNote);
router.post("/createNotes", createNotes);
router.patch("/updatenote/:id", updatenote);
router.delete("/deleteNote/:id",deleteNote);
router.get("/searchNotes/:category", searchNotes);
router.get("/pinnedNotes", pinnedNotes);
module.exports = router;