import { Component, inject, input } from '@angular/core';
import { BlogpostService } from '../../Blogpost/Services/blogpost-service';
import { DatePipe } from '@angular/common';
import { MarkdownComponent } from "ngx-markdown";

@Component({
  selector: 'app-blog-details',
  imports: [DatePipe, MarkdownComponent],
  templateUrl: './blog-details.html',
  styleUrl: './blog-details.css',
})
export class BlogDetails {
  url= input<string | undefined>();
  blogPostService = inject(BlogpostService);
  blogPostRef = this.blogPostService.getBlogpostByUrlHandle(this.url);
  isLoading = this.blogPostRef.isLoading;
  blogDetailsResponse = this.blogPostRef.value;

}
