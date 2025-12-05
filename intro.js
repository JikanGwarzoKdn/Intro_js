//1. Using separate variables
// const FullName = "Saifullahi Suleiman"
// const Age = 26
// const Fav_Prog = ["Python", "C++", "Java", "Javascipt", "PHP"]

//2. Using Object to group related data
const Info = {
    Name: {
        Fname: "SAIFULLAHI",
        Sname: "SULEIMAN",
        Nname: "JikanGwarzoKdn"
    },
    Age: 26,
    Fav_Prog: ["Python", "C++", "Java", "Javascipt", "PHP"]
};
console.log("First Name:", Info.Name.Fname);
console.log("Second Name:", Info.Name.Sname);
console.log("Nick Name:", Info.Name.Nname);
console.log("Age:", Info.Age);
console.log("Favorite Programming Languages:", Info.Fav_Prog);

