import { model, Schema } from "mongoose";

const usersSchema = new Schema({
    name: { type: String, require: true },
    email: { type: String, require: true, unique: true },
    password: { type: String, require: true, minlength: [6, "tvar password 6 tadan kam bomasligi kere bomasa bir toda molla kelib hammasini koziga tiqadi :)"] },
    phone: { type: String, minlength: [12,"bor bor asabga oynama tvar blat "], maxlength: [13, "tvarr san uzbeksan sanda nomer maxsimum 13 ta boladi "] }
}, {
    versionKey: false,
    timestamps: true
})

export default model("user", usersSchema)
