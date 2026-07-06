export interface BlogImage{
Id : string,
FileName : string,
FileExtension : string,
Title : string,
Url : string,
DateCreated : string,
}

export interface uploadImageFormDto{
    File: File,
    Name : string,
    Title : string,
}