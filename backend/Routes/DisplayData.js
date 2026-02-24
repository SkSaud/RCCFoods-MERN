const express = require('express');
const router = express.Router();

router.post('/foodData',async(req,res)=>{
    try {
        res.send([global.food_items,global.foodCategory]); // Send the global variable containing the fetched data as a response
    } catch (error) {
        console.log(error.message);
            res.send("Server Error");
    }
})  

module.exports=router;