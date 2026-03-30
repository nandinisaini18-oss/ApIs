import mongoose from "mongoose"

const notSchema = new mongoose.Schema({
    title : String,
    description : String
})

const noteModel = mongoose.model("notes" , notSchema)

export default noteModel