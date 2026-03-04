const purchaseModel = require("../model/purchase.model");
const products = require("../model/product.model");

async function routes(fastify, options) {
    fastify.post("/purchase",async(req) => {
        const {userName, productName, quantity} = req.body;
        const product = await products.findOne({name:productName});
        
        if(!product){
            return("Product Not found");
        }

        if(product.stock < quantity){
            return("Insufficient Stock");
        }

      // code to reduce stock in products table. Not working as expected.
        products.updateOne(
            {name:productName},
            {$inc:{stock:-quantity}}
        );
        
        return await purchaseModel.create(req.body);

    });

    fastify.get("/purchase",async(req) => {
        return await purchaseModel.find();
    });
}

module.exports = routes;