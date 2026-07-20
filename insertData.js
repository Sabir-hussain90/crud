const db = require("./database");


const students = [

    ["Ali",22,"Computer Science","Multan"],
    ["Ahmed",23,"Software Engineering","Lahore"],
    ["Usman",21,"Artificial Intelligence","Islamabad"],
    ["Hassan",24,"Computer Science","Karachi"],
    ["Bilal",20,"Data Science","Peshawar"],
    ["Hamza",25,"Cyber Security","Quetta"],
    ["Zain",22,"Information Technology","Faisalabad"],
    ["Saad",23,"Software Engineering","Rawalpindi"],
    ["Ahsan",21,"AI","Sialkot"],
    ["Talha",24,"Computer Science","Bahawalpur"]

];


const query = `
INSERT INTO students
(name,age,department,city)
VALUES(?,?,?,?)
`;


students.forEach((student)=>{


    db.run(
        query,
        student,
        function(err){

            if(err){
                console.log(err.message);
            }
            else{
                console.log(
                "Inserted ID:",
                this.lastID
                );
            }

        }
    );


});