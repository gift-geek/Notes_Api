const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema({
	title : {
		type : String,
		reuired : true
	},
	content : {
		type : String,
		required : true
	},
	category : {
		type : String
	},
	pinned : {
        type : Boolean,
        default : false
	}
});

const NoteModel = mongoose.model("Note",noteSchema);

module.exports = NoteModel;