const db = require("./database");


db.run(
`
UPDATE students

SET 
name = ?,
age = ?,
department = ?,
city = ?

WHERE id = ?

`,
[
    "Bilal Ahmed",
    21,
    "AI",
    "Lahore",
    5
],

function(err){

    if(err){

        console.log(err.message);

    }
    else{

        console.log("Updated Rows:", this.changes);

    }

});