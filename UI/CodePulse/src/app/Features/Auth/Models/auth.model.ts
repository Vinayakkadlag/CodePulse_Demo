export interface LoginIpDto
{
    Email:string;
    Password:string;
}

export interface LoginResponse
{
    Email:string;
    Roles:string[];
}

export interface User
{
    Email:string;
    Roles:string[];
}