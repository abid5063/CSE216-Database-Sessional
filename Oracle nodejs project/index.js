const oracledb = require('oracledb');
const express = require('express');
const path = require('path');
const { notStrictEqual } = require('assert');
const app = express();

const port=3004;
console.log(__dirname);
// app.use(express.static(path));


async function run(query) {
    try {
        const connection = await oracledb.getConnection({
            user: "TRAVELERS",
            password: "12345",
            connectionString: "127.0.0.1/orclpdb"
        });

        const result = await connection.execute(query);

        await connection.close();

        return result.rows; // Return the rows from the query result
    } catch (error) {
        console.error("Error:", error);
        throw error; // Rethrow the error for handling in your Express routes
    }
}

// Define a new route to handle /result
app.get('/result', async (req, res) => {
    try {
        // Define your query here
        const query = 'SELECT * FROM "TRAVELERS"."TOUR_SPOT"';

        const data = await run(query);

        // Send the query result as a JSON response
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: "An error occurred." });
    }
});

app.get('/',(req,res)=>{
    //res.sendFile(path.join(__dirname,'/index.html'));
    res.send(`oi chole?`);
})



app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
