const jwt = require("jsonwebtoken");

module.exports = function(req, res, next) {

    // Get token from header
    let token = req.header("Authorization");


    // Check token exists
    if (!token) {

        return res.status(401).json({

            message: "Access Denied. No Token Provided"

        });

    }


    try {

        // Support "Bearer token" format also
        if(token.startsWith("Bearer ")){

            token = token.split(" ")[1];

        }


        const verified = jwt.verify(
            token,
            process.env.JWT_SECRET
        );


        // Store user data
        req.user = verified;


        next();


    } catch(error) {


        return res.status(401).json({

            message:"Invalid or Expired Token"

        });


    }

};