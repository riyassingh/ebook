const router = require("express").Router();
const User = require("../models/user");
const { authenticateToken } = require("../routes/userAuth.js");

router.put("/add-to-cart", authenticateToken, async (req, res) => {
    try {
        const { bookId, id } = req.body; 

        if (!bookId || !id) {
            return res.status(400).json({
                status: "Error",
                message: "Book ID and User ID are required",
            });
        }

        const user = await User.findById(id);
        if (!user) {
            return res.status(404).json({
                status: "Error",
                message: "User not found",
            });
        }

        // Check if book is already in cart
        const isBookInCart = user.cart.includes(bookId);
        if (isBookInCart) {
            return res.json({
                status: "Success",
                message: "Book is already in cart",
            });
        }

        await User.findByIdAndUpdate(id, { $push: { cart: bookId } });

        return res.json({
            status: "Success",
            message: "Book added to cart",
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "An error occurred" });
    }
});
//remove book from cart
router.put("/remove-from-cart/:bookId", async (req, res) => {
    try {
        const { bookid}=req.params;
        const {id}=req.headers;
        await User.findByIdAndUpdate(id,{
            $pull:{cart:bookid},
        });
        return res.json({
            status:"Success",
            message:"Book removed from cart",
        });
    }catch(error){
        console.log(error);
        return res.status(500).json({message:"An error occured"})
    }
});
//get cart of particular user
router.get("/get-user-cart",authenticateToken,async(req,res)=>{
    try{
        const {id}=req.headers;
        const userData=await User.findById(id).populate("cart");
        const cart=userData.cart.reverse();
        return res.json({
            status:"Success",
            data:cart,
        });
    }catch(error){
        console.log(error);
        return res.status(500).json({message:"An error occured"});
    
    }
});
module.exports = router;

