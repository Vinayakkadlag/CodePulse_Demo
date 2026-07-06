import { Category } from "../../Category/Models/category.model";

export interface CreateBlogpostRequestDto{
  Title: string;
  ShortDescription: string;
  Content: string;
  FeaturedImageUrl: string;
  UrlHandle: string;
  PublishedDate: Date;
  Author: string;
  IsVisible: boolean;
  Category:string[];
}

export interface Blogposts{
  Id: string;
  Title: string;
  ShortDescription: string;
  Content: string;
  FeaturedImageUrl: string;
  UrlHandle: string;
  PublishedDate: string;   // maps to C# DateTime
  Author: string;
  IsVisible: boolean;
  Categories:Category[];
}

export interface UpdateBlogpostRequest{
  Title: string;
  ShortDescription: string;
  Content: string;
  FeaturedImageUrl: string;
  UrlHandle: string;
  PublishedDate: Date;   // maps to C# DateTime
  Author: string;
  IsVisible: boolean;
  Category:string[];
}

