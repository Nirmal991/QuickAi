import sql from "../configs/db.js";


export const getUserCreations = async(req, res) => {
    try {
        const { userId } = req.auth();

        const creations = await sql`SELECT * FROM creations WHERE user_id = ${userId} ORDER BY
        created_at DESC`;

        res.json({ success: true, message: creations })
    } catch (error) {
        res.json({success: false, message: error.message});
    }
}

export const getPublishedCreations = async(req, res) => {
    try {
        const creations = await sql`SELECT * FROM creations WHERE publish = true ORDER BY
        created_at DESC`;

        res.json({ success: true, message: creations })
    } catch (error) {
        res.json({success: false, message: error.message});
    }
}

export const toggleLikeCreations = async(req, res) => {
    try {

        const { userId } = req.auth()
        const { id } = req.body

        const [creation] = await sql`SELECT * FROM creations WHERE id = ${id}`

        if (!creation) {
            return res.json({success: false, message: "Cretaion not found"})
        }

        const currentLike = creation.likes;
        const userIdStr = userId.toString();
        let updatedLike;
        let message;

        if (currentLike.includes(userIdStr)) {
            updatedLike = currentLike.filter((user)=> user!==userIdStr);
            message = 'Cretaion Unliked'
        }else{
            updatedLike = [...currentLike, userIdStr]
            message = 'Creation Liked'
        }

        const formattedArray = `{${updatedLike.join(',')}}`

        await sql`UPDATE creations SET Likes = ${formattedArray}: text[] WHERE id = ${id}`;

        res.json({ success: true, message })
    } catch (error) {
        res.json({success: false, message: error.message});
    }
}