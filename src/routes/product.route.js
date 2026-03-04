const productModel = require("../model/product.model");

async function routes(fastify) {
    fastify.post("/products",async(req) => {
        return await productModel.create(req.body);
    });

    fastify.get("/products",async(req) => {
        return await productModel.find();
    });

    fastify.put("/products/:id",async(req) => {
        return await productModel.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        )
    });
}

module.exports = routes;