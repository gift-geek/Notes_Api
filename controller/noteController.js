const NoteModel = require("../model/noteModel");
//CRUD
const createNotes = async (req,res) => {
	try{
		const {title,content,category} = req.body
		const notes = await NoteModel.create({title,content,category});
		return res.status(200).json({message : "Notes Created", data : notes});
	}catch(error){
		return res.status(500).json({message : "Error Creating Notes", error : error.message})
	}
};
const getAllNotes = async (req, res)=> {
	try{
		const notes = await NoteModel.find();
		return res.status(200).json({message : "All Notes", data : notes});
	}catch(error){
		return res.status(500).json({message : "Error Getting All Notes", error : error.message})
	}
};
const getOneNote = async (req,res) => {
	try{
		const {id} =req.params;
		const notes = await NoteModel.findById(id);
		return res.status(200).json({message : "Note found", data : notes});
	}catch(error){
		return res.status(500).json({message : "Error Getting Note", error : error.message})
	}
};
const updatenote = async (req, res) => {
	try{
		const {id} = req.params;
		const{title,content,pinned} = req.body;
		const notes = await NoteModel.findByIdAndUpdate(id, {title,content,pinned},{new:true});
		return res.status(200).json({message : "Note Updated", data : notes});
	}catch(error) {
		return res.status(500).json({message : "Error Updating Note", error : error.message})
	}
};
const deleteNote = async (req, res) => {
	try{
		const {id} = req.params;
		const notes = await NoteModel.findByIdAndDelete(id);
		return res.status(200).json({message : "Note deleted"});
	}catch(error){
		return res.status(500).json({message : "Error deleting Note", error : error.message})
	}
};
const searchNotes = async (req,res) => {
	try{
		const {category} = req.params;
		const notes = await NoteModel.find({
			category : {$regex : category, $options : "i"}
		});
		if(notes.length === 0){
			return res.status(404).json({message : "No Notes Found in this category"})
		}
		return res.status(200).json({message : "Notes Found", data : notes});
	}catch(error){
		return res.status(500).json({message : "Error Finding Note", error : error.message})
	}
};
const pinnedNotes = async(req, res) => {
	try{
		const notes = await NoteModel.find({pinned : true});
		return res.status(200).json({message : "Pinned Notes Found", data : notes});
	}catch(error){
		return res.status(500).json({message : "Error finding Pinned Notes", error : error.message})
	}
}

module.exports = {
	searchNotes,
	deleteNote,
	updatenote,
	pinnedNotes,
	getOneNote,
	getAllNotes,
	createNotes,

}