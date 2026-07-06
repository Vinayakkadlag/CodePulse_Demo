import { Component, inject, effect } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CategoryService } from '../Services/category-service';

@Component({
  selector: 'app-category-list',
  imports: [RouterLink],
  templateUrl: './category-list.html',
  styleUrl: './category-list.css',
})
export class CategoryList {
    private categoryService = inject(CategoryService);
    private getAllCategoryRef = this.categoryService.getAllCategories();
    isLoading = this.getAllCategoryRef.isLoading;
    isError = this.getAllCategoryRef.error;
    categoryLst = this.getAllCategoryRef.value;

    constructor() {
    // 👇 effect will re-run whenever categoryLst changes
    effect(() => {
      console.log('Categories:', this.categoryLst());
    });
  }
}
