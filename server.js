const fastify = require("fastify")();

const connectDB = require("./src/config/db");

const userRoute = require("./src/routes/user.route");
const productRoute = require("./src/routes/product.route");
const purchaseRoute = require("./src/routes/purchase.route");

const app = async() =>{
    await connectDB();

    fastify.register(userRoute);
    fastify.register(productRoute);
    fastify.register(purchaseRoute);

    await fastify.listen({port:3000});
    console.log("Server running on port 3000");
};

app();