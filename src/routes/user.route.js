const userModel = require("../model/user.model");

async function routes(fastify) {
    fastify.post("/users",async(req) => {
        return await userModel.create(req.body);
    });

    fastify.get("/users",async(req) => {
        return await userModel.find();
    });

    fastify.put("/users/:id",async(req) => {
        return await userModel.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
    });
}
module.exports = routes;