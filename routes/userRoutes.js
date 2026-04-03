const express=require("express");
const router=express.Router();

// debug: log requests hitting this router
// console.log('userRoutes loaded');
// router.use((req, res, next) => {
//     console.log('userRoutes ->', req.method, req.path);
//     next();
// });

const {
    createUser,
    getUsers,
    deleteUser,
    updateUser,
}=require("../controllers/userController");



router.post("/create",createUser);
router.get("/get",getUsers);
router.delete("/:id",deleteUser);
router.put("/:id",updateUser);

module.exports=router;
