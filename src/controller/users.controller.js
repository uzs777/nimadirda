import usersModels from "../models/users.models.js";

class userController {
    async create(req, res) {
        try {
            const newUser = await usersModels.create(req.body);
            return res.status(200).send({
                message: "success user created",
                data: newUser
            })
        } catch (error) {
            console.error(error)
            return res.send({
                message: error.message
            })
        }
    }
    async findAll(req, res) {
        try {
            const users = await usersModels.find();
            if (!users) {
                return res.status(404).json({
                    message: "users not fount"
                })
            }
            return res.status(200).json({
                message: "success  tvar qara zapchastlari chiqdi :)",
                data: users
            })
        } catch (error) {
            console.error(error)
            return res.send({
                message: error.message
            })
        }
    }
    async findById(req, res) {
        try {
            const user = await usersModels.findById(req.params.id);
            if (!user) {
                return res.status(404).json({
                    message: "user not fount",
                    user
                })
            }
            return res.status(200).json({
                message: "success tvarr qara san soragan zapchastini topdim mana ",
                data: user
            })
        } catch (error) {
            console.error(error);
            return res.send({
                message: error.message
            })
        }
    }
    async update(req, res) {
        try {
            const update = await usersModels.findByIdAndUpdate(req.params.id, req.body, { new: true });
            if (!update) {
                return res.status(404).json({
                    message: "not fount update user ",
                })
            }
            return res.status(200).json({
                message: "success tvar san etgan zapchastni update qilib qoydim qara bilse bilarsan :)",
                data: update
            })
        } catch (error) {
            console.error(error);
            return res.send({
                message: error.message
            })
        }
    }
    async delete(req, res) {
        try {
            const delate = await usersModels.findByIdAndDelete(req.params.id);
            if (!delate) {
                return res.status(404).json({
                    message: "not fount delete user"
                })
            }
            return res.status(200).json({
                message: "seccess sanga yoqmagan tvarni ochirib yubordim lekin sanam tvarsan ",
                data: delate
            })
        } catch (error) {
            console.error(error);
            return res.send({
                message: error.massage
            })
        }
    }
}

export default new userController();