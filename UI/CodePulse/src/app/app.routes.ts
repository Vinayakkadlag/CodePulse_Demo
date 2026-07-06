import { Routes } from '@angular/router';
import { CategoryList } from './Features/Category/category-list/category-list';
import { AddCategory } from './Features/Category/add-category/add-category';
import { EditCategory } from './Features/Category/edit-category/edit-category';
import { BlogpostAdd } from './Features/Blogpost/blogpost-add/blogpost-add';
import { BlogpostList } from './Features/Blogpost/blogpost-list/blogpost-list';
import { EditBlogposts } from './Features/Blogpost/edit-blogposts/edit-blogposts';
import { Login } from './Features/Auth/login/login';
import { adminGuard } from './Features/Auth/guards/admin-guard';
import { Home } from './Features/Public/home/home';
import { BlogDetails } from './Features/Public/blog-details/blog-details';

export const routes: Routes = [
    {
        path:'',
        component:Home,
    },
    {
        path:'blog/:url',
        component:BlogDetails,
    },
    {
        path: 'login',
        component:Login,
    },
    {
        path: 'admin/categories',
        component: CategoryList,
        // canActivate: [adminGuard]
    },
    {
        path: 'admin/categories/add',
        component: AddCategory,
       // canActivate: [adminGuard]
    },
    {
        path: 'admin/categories/edit/:Id',
        component:EditCategory,
        //canActivate: [adminGuard]
    },
    {
        path: 'admin/blogposts',
        component: BlogpostList,
        //canActivate: [adminGuard]
    },
    {
        path: 'admin/blogposts/add',
        component: BlogpostAdd,
        //canActivate: [adminGuard]
    },
    {
        path: 'admin/blogposts/edit/:Id',
        component:EditBlogposts,
        //canActivate: [adminGuard]
    },
    
];
