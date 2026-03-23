const router = require("express").Router();
const User = require("../models/user");
const { authenticateToken } = require("../routes/userAuth.js");
//add book to fav
router.put("/add-book-to-favourite", authenticateToken, async (req, res) => {
    try {
        const { bookid, id } = req.headers; 

        if (!id || !bookid) {
            return res.status(400).json({ message: "User ID and Book ID are required" });
        }

        const userData = await User.findById(id);
        if (!userData) {
            return res.status(404).json({ message: "User not found" });
        }

        if (userData.favourites.includes(bookid)) {
            return res.status(200).json({ message: "Book is already in favourites", favourites: userData.favourites });
        }

        const updatedUser = await User.findByIdAndUpdate(
            id, 
            { $push: { favourites: bookid } }, 
            { new: true }
        );

        return res.status(200).json({
            message: "Book added to favourites",
            favourites: updatedUser.favourites
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
});
//remove book from fav
router.delete("/remove-book-from-favourite", authenticateToken, async (req, res) => {
    try {
        const { bookid, id } = req.headers; // Ensure headers are correctly received

        if (!id || !bookid) {
            return res.status(400).json({ message: "User ID and Book ID are required" });
        }

        const userData = await User.findById(id);
        if (!userData) {
            return res.status(404).json({ message: "User not found" });
        }

        // Check if book is NOT in favourites
        if (!userData.favourites.includes(bookid)) {
            return res.status(400).json({ message: "Book is not in favourites" });
        }

        // Remove book from favourites
        const updatedUser = await User.findByIdAndUpdate(
            id,
            { $pull: { favourites: bookid } }, // $pull removes the bookid from the array
            { new: true } // Return the updated document
        );

        return res.status(200).json({ 
            message: "Book removed from favourites", 
            favourites: updatedUser.favourites 
        });

    } catch (error) {
        console.error("Error:", error);
        res.status(500).json({ message: "Internal server error" });
    }
});
//get fav book of particular user
router.get("/get-favourite-books",authenticateToken,async (req,res)=>{
    try{
        const {id}=req.headers;
        const userData=await User.findById(id).populate("favourites");
        const favouriteBooks=userData.favourites;
        return res.json({
            status:"Success",
            data:favouriteBooks,
        })
    }catch(error){
        console.log(error);
        return res.status(500).json({message:"An error occured"});
    }
})
module.exports = router;
