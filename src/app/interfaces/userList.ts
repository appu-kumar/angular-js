export interface User {
    name : string,
    id : number,
    mobileNumber: number,
    dept: string,
    manager: string,
    salary: number,
    employmentType: string
}

export interface UserList {
    totalUser : number,
    userType : string,
    users : User[],
}