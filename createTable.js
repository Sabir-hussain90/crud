const db = require("./database");


db.run(`
CREATE TABLE IF NOT EXISTS students(

    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    age INTEGER,
    department TEXT,
    city TEXT

)
`,
(err)=>{

    if(err){
        console.log(err.message);
    }
    else{
        console.log("Table Created Successfully");
    }

});