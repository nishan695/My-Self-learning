let DATA = "secret information";

class User {
    constructor(name,email){
        this.name = name ;
        this.email = email;

    }
    viewData() {
        console.console.log(("websitedata"));
        
    }
}

class admin extends User{
    constructor(name,email){
        super(name,email)
    }
    editData(){
        DATA = "some new value";
    }
}

let student1 = new User("Nishan","nishan@gmail.com");
let student2 = new User("shuvam","shuvam@gmail.com");

let teacher1 = new User("sagar", "sagar@gmail.com");

let admin1 = new admin("admin","admin@gmail.com");