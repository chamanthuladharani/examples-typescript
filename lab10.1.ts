interface User {
    readonly id: number;
    name: string;
    age: number;
}

const user1: User = {
    id: 1,
    name: "Ravi",
    age: 20
};


user1.name = "Karthik";
console.log(user1);

user1.age = 25;
console.log(user1);
