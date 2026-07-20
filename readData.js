const db = require("./database");


db.all(
"SELECT * FROM students",
[],
(err,rows)=>{

    if(err){
        console.log(err.message);
    }
    else{
        console.table(rows);
    }

});